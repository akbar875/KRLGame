import * as THREE from 'three';
import { clipRail, comparePlatforms, mappedPlatforms, project, stationFrame } from './geometry.js';
import { createScene, doorPlayback, ground, loadModel, platformOverlay, rails, stationPin } from './scene.js';

const $ = id => document.getElementById(id);
const ids = ['depok', 'citayam', 'bojong-gede'];
const stationNames = ['Depok', 'Citayam', 'Bojong Gede'];
const numeric = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const viewport = $('viewport');
const status = $('viewport-status');
const doorButtons = { left: $('door-left'), right: $('door-right') };
const doorTitles = { left: 'Kiri', right: 'Kanan' };
const modelLabels = { cab: 'Kereta kepala', middle: 'Kereta tengah' };
let scene;
let assets;
let active = 'depok';
let activeDoor;
let groups = {};
let doorLabels = [];
let cameraMode = 'orbit';
let revision = 0;
let settledRevision = 0;

async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Gagal memuat ${path} (${response.status})`);
  return response.json();
}

async function loadAssets() {
  const [manifest, graph, geojson, context] = await Promise.all([
    read('/assets/manifest.json'), read('/assets/track-graph.json'), read('/assets/corridor.geojson'), read('/osm-context.json'),
  ]);
  const [cab, middle, ...stationMetadata] = await Promise.all([
    read(`/assets/${manifest.train.cabMetadata}`),
    read(`/assets/${manifest.train.middleMetadata}`),
    ...manifest.stations.map(station => read(`/assets/${station.metadata}`)),
  ]);
  const nodes = new Map(graph.nodes.map(node => [node.id, new THREE.Vector3(...node.position)]));
  const routes = graph.routes.map(route => ({ ...route, points: route.samples.map(sample => nodes.get(sample.nodeId)) }));
  const rawTracks = context.elements.filter(element => element.type === 'way' &&
    element.tags.railway === 'rail' && element.tags.usage === 'main' &&
    element.tags.name === 'Jalur Kereta Api Jakarta Kota–Bogor' && !element.tags.service)
    .map(element => element.geometry.map(({ lon, lat }) => project(lon, lat, graph.reference)));
  return { manifest, graph, routes, nodes, geojson, rawTracks, train: { cab, middle }, stationMetadata };
}

function useCamera(mode) {
  cameraMode = mode;
  $('camera-orbit').setAttribute('aria-pressed', String(mode === 'orbit'));
  $('camera-top').setAttribute('aria-pressed', String(mode === 'top'));
  $('look-left').setAttribute('aria-pressed', String(mode === 'left'));
  $('look-right').setAttribute('aria-pressed', String(mode === 'right'));
  $('viewport-hints').innerHTML = mode === 'top'
    ? 'Seret kanan untuk geser <span>·</span> Gulir untuk zoom'
    : 'Seret untuk putar <span>·</span> Gulir untuk zoom';
  if (scene && settledRevision === revision) scene.setCamera(mode);
}

function updateViewControls() {
  const stationIndex = ids.indexOf(active);
  const corridor = active === 'corridor';
  $('view-type').textContent = corridor ? 'KORIDOR' : active === 'train' ? 'MODEL KRL' : 'STASIUN';
  $('view-title').textContent = corridor ? 'Depok–Bojong Gede' : active === 'train' ? modelLabels[$('train-model').value] : stationNames[stationIndex];
  $('station-controls').hidden = stationIndex < 0;
  $('corridor-controls').hidden = !corridor;
  $('train-controls').hidden = corridor;
  $('train-model-control').hidden = active !== 'train';
  $('viewport-key').hidden = active === 'train';
  $('viewport-key').querySelectorAll('span').forEach((item, i) => { item.hidden = corridor && i > 0; });
  for (const button of document.querySelectorAll('[data-view]')) {
    if (button.classList.contains('nav-button')) button.setAttribute('aria-pressed', String(button.dataset.view === active));
  }
}

function updateDoorButtons() {
  for (const [side, button] of Object.entries(doorButtons)) {
    const state = activeDoor?.states[side];
    button.disabled = !state;
    button.setAttribute('aria-pressed', String(Boolean(state?.open)));
    button.setAttribute('aria-label', `${state?.open ? 'Tutup' : 'Buka'} pintu ${doorTitles[side].toLowerCase()}`);
  }
  if (!activeDoor) {
    $('door-state').textContent = 'Memuat klip pintu…';
    return;
  }
  const phrase = (side, state) => `${doorTitles[side]} ${state.motion ? (state.open ? 'membuka' : 'menutup') : (state.open ? 'terbuka' : 'tertutup')}`;
  $('door-state').textContent = Object.entries(activeDoor.states).map(([side, state]) => phrase(side, state)).join(' · ');
}

function layers() {
  if (groups.prefab) groups.prefab.visible = $('show-prefab').checked;
  if (groups.osm) groups.osm.visible = $('show-osm').checked;
  for (const label of doorLabels) label.hidden = !$('show-door-markers').checked;
  scene.invalidate();
}

function addDoorLabels(metadata, position) {
  const counts = { left: 0, right: 0 };
  doorLabels = metadata.doors.map(door => {
    const index = ++counts[door.side];
    const abbreviation = door.side === 'left' ? 'Ki' : 'Ka';
    const point = new THREE.Vector3(...door.position).add(position);
    point.x += Math.sign(door.position[0]) * .15;
    point.y += 1.3;
    const label = scene.label(abbreviation + index, point, { kind: 'door' });
    label.title = `Pintu ${doorTitles[door.side].toLowerCase()} ${index}`;
    return label;
  });
}

function reportPlatform(results, stationIndex, trackIndex, mappedSpacing, nominalSpacing) {
  for (const [side, result] of Object.entries(results)) {
    const output = $(`gap-${side}`);
    const range = result.count
      ? `${numeric.format(result.nearest)}${result.farthest - result.nearest >= .01 ? `–${numeric.format(result.farthest)}` : ''} m`
      : '—';
    output.textContent = range;
    const help = document.createElement('small');
    const prefab = result.prefab === null ? '—' : `${numeric.format(result.prefab)} m`;
    help.textContent = `OSM ${result.count}/${result.total} pintu · prefab ${prefab}`;
    help.className = 'field-note';
    help.style.display = 'block';
    output.append(help);
  }
  $('track-spacing').textContent = `Jarak sumbu rel di marker: OSM ${numeric.format(mappedSpacing)} m · acuan prefab ${numeric.format(nominalSpacing)} m.`;
  $('platform-note').textContent = 'Potongan horizontal di tengah tiap pintu, hingga 12 m ke samping. Angka negatif berarti tepi masuk ke lebar model. Tinggi peron dan kecocokan naik-turun belum terverifikasi.';
  const trackStop = assets.routes[trackIndex].stops[stationIndex];
  $('scene-info').textContent = `Jalur ${trackIndex + 1} · KM ${numeric.format(trackStop.chainageMeters / 1000)} · marker berhenti simulasi`;
}

async function renderTrain(world) {
  const variant = $('train-model').value;
  const level = assets.manifest.train[variant][Number($('train-lod').value)];
  const model = await loadModel(level.file);
  world.add(ground(80, 80), rails([new THREE.Vector3(0, 0, -28), new THREE.Vector3(0, 0, 28)], { selected: true }), model.root);
  return {
    setup: { target: new THREE.Vector3(0, 1.5, 0), distance: 27, orbit: [1.0, .48, .78] },
    model, metadata: assets.train[variant],
    info: `${level.triangles.toLocaleString('id-ID')} triangle · LOD ${level.lod} · model original sintetis`,
  };
}

async function renderStation(world, index) {
  const trackIndex = Number($('track-select').value);
  const lod = Number($('train-lod').value);
  const details = assets.manifest.stations[index].levels[Number($('station-lod').value)];
  const [model, prefab] = await Promise.all([loadModel(assets.manifest.train.cab[lod].file), loadModel(details.file)]);
  const metadata = assets.train.cab;
  const frame = stationFrame(assets.routes, index);
  const trainPosition = frame.trackCenters[trackIndex];
  model.root.position.copy(trainPosition);
  const mapped = mappedPlatforms(assets.geojson, assets.graph.reference, ids[index], frame.local);
  const osm = platformOverlay(mapped);
  prefab.root.updateMatrixWorld(true);
  const decks = [];
  prefab.root.traverse(object => {
    if (object.isMesh && object.material.name === 'concrete') decks.push(new THREE.Box3().setFromObject(object));
  });
  world.add(ground(310, 62));
  for (const raw of assets.rawTracks) {
    const context = clipRail(raw.map(frame.local), 125).filter(point => Math.abs(point.x) < 35);
    if (context.length > 1) world.add(rails(context, { context: true }));
  }
  for (const [i, route] of assets.routes.entries()) {
    world.add(rails(clipRail(route.points.map(frame.local), 125), { selected: trackIndex === i }));
  }
  world.add(prefab.root, model.root, osm);
  return {
    setup: { target: trainPosition.clone().setY(1), distance: 50, orbit: [Math.sign(trainPosition.x) * 1.05, .65, .82] },
    model, metadata, trainPosition, index, trackIndex,
    groups: { prefab: prefab.root, osm },
    results: comparePlatforms(mapped, trainPosition, metadata.doors, decks),
    mappedSpacing: Math.abs(frame.trackCenters[0].x - frame.trackCenters[1].x),
    nominalSpacing: Math.abs(assets.stationMetadata[index].trackCenterOffsetsX[0] - assets.stationMetadata[index].trackCenterOffsetsX[1]),
  };
}

function renderCorridor(world) {
  const box = new THREE.Box3().setFromPoints(assets.routes.flatMap(route => route.points));
  const center = box.getCenter(new THREE.Vector3());
  const floor = ground(17500, 35);
  floor.position.copy(center);
  world.add(floor);
  for (const [i, route] of assets.routes.entries()) world.add(rails(route.points, { overview: true, selected: i === 0 }));
  const markers = assets.routes[0].stops.map((stop, i) => {
    const point = assets.nodes.get(stop.nodeId);
    world.add(stationPin(point));
    return { point: point.clone().setY(70), id: ids[i], name: stationNames[i] };
  });
  return {
    setup: { target: center, distance: 15300, orbit: [.15, .86, .57], overview: true },
    markers, info: `Dua jalur utama · ${assets.graph.edges.length} segmen · elevasi datar`,
  };
}

async function renderView() {
  const currentRevision = ++revision;
  const view = active;
  const stationIndex = ids.indexOf(view);
  activeDoor = null;
  updateDoorButtons();
  updateViewControls();
  viewport.setAttribute('aria-busy', 'true');
  status.hidden = false;
  status.textContent = 'Memuat aset 3D…';
  try {
    const world = new THREE.Group();
    const item = view === 'train' ? await renderTrain(world)
      : stationIndex >= 0 ? await renderStation(world, stationIndex) : renderCorridor(world);
    if (currentRevision !== revision) return;
    scene.setWorld(world, item.setup);
    scene.setCamera(cameraMode);
    groups = item.groups ?? {};
    doorLabels = [];
    if (item.model) {
      activeDoor = doorPlayback(item.model);
      addDoorLabels(item.metadata, item.trainPosition ?? new THREE.Vector3());
    }
    for (const marker of item.markers ?? []) scene.label(marker.name, marker.point, { action: () => selectView(marker.id) });
    if (item.results) reportPlatform(item.results, item.index, item.trackIndex, item.mappedSpacing, item.nominalSpacing);
    else $('scene-info').textContent = item.info;
    layers();
    updateDoorButtons();
    status.hidden = true;
    settledRevision = currentRevision;
  } catch (error) {
    if (currentRevision !== revision) return;
    status.textContent = `Aset tidak dapat ditampilkan. ${error.message}`;
    console.error(error);
  } finally {
    if (currentRevision === revision) viewport.setAttribute('aria-busy', 'false');
  }
}

function selectView(view) {
  if (!assets || view === active) return;
  active = view;
  useCamera(view === 'corridor' ? 'top' : 'orbit');
  void renderView();
}

function startInterface() {
  $('corridor-summary').textContent = assets.routes.map((route, i) => `Jalur ${i + 1} · ${numeric.format(route.distanceMeters / 1000)} km`).join(' | ');
  assets.routes[0].stops.forEach((stop, i) => {
    const button = document.createElement('button');
    const km = document.createElement('small');
    button.type = 'button';
    button.className = 'corridor-station';
    button.textContent = stationNames[i];
    km.textContent = `KM ${numeric.format(stop.chainageMeters / 1000)}`;
    button.append(km);
    button.addEventListener('click', () => selectView(ids[i]));
    $('corridor-stations').append(button);
  });
  for (const button of document.querySelectorAll('[data-view]')) button.addEventListener('click', () => selectView(button.dataset.view));
  for (const id of ['train-model', 'train-lod', 'track-select', 'station-lod']) $(id).addEventListener('change', renderView);
  for (const id of ['show-osm', 'show-prefab', 'show-door-markers']) $(id).addEventListener('change', layers);
  $('camera-top').addEventListener('click', () => useCamera('top'));
  $('camera-orbit').addEventListener('click', () => useCamera('orbit'));
  $('camera-reset').addEventListener('click', () => useCamera(cameraMode));
  $('look-left').addEventListener('click', () => useCamera('left'));
  $('look-right').addEventListener('click', () => useCamera('right'));
  for (const [side, button] of Object.entries(doorButtons)) button.addEventListener('click', () => {
    activeDoor?.toggle(side);
    updateDoorButtons();
  });
  window.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('input,select,button')) return;
    if (event.key === '1') selectView('train');
    if (event.key === '2') selectView('corridor');
  });
}

try {
  assets = await loadAssets();
  scene = createScene(viewport, $('labels'));
  startInterface();
  await renderView();
  let previous;
  function frame(now) {
    const delta = previous === undefined ? 0 : Math.min(.1, (now - previous) / 1000);
    previous = now;
    if (activeDoor && Object.values(activeDoor.states).some(state => state.motion)) {
      if (activeDoor.update(delta)) updateDoorButtons();
      scene.invalidate();
    }
    scene.draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
} catch (error) {
  status.textContent = `Viewer tidak dapat dimulai. ${error.message}`;
  viewport.setAttribute('aria-busy', 'false');
  console.error(error);
}
