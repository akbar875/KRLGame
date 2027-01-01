import * as THREE from 'three';
import { clipRail, comparePlatforms, mappedPlatforms, project, stationFrame } from './geometry.js';
import { createScene, doorPlayback, ground, loadModel, platformOverlay, rails, stationPin } from './scene.js';
import { createCc0Preview } from './cc0-preview.js';
import { sampleRender } from './benchmark.js';

const $ = id => document.getElementById(id);
const ids = ['depok', 'citayam', 'bojong-gede'];
const stationNames = ['Depok', 'Citayam', 'Bojong Gede'];
const numeric = new Intl.NumberFormat('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const viewport = $('viewport');
const status = $('viewport-status');
const doorButtons = { left: $('door-left'), right: $('door-right') };
const doorTitles = { left: 'Kiri', right: 'Kanan' };
const modelLabels = { cab: 'Kereta kepala', middle: 'Kereta tengah' };
const categoryLabels = { rail: 'Rel', station: 'Stasiun dan dipo', depot: 'Dipo', road: 'Jalan', crossing: 'Perlintasan', scenery: 'Lingkungan', vehicle: 'Kendaraan', npc: 'Penumpang' };
let scene;
let assets;
let active = 'depok';
let activeDoor;
let groups = {};
let doorLabels = [];
let cameraMode = 'orbit';
let audioPlayer;
let libraryMotion;
let revision = 0;
let settledRevision = 0;
const libraryAsset = () => assets.library.find(asset => asset.id === $('library-model').value);
const cc0Enabled = () => $('show-cc0-kit').checked;

async function read(path) {
  const response = await fetch(path);
  if (!response.ok) throw new Error(`Gagal memuat ${path} (${response.status})`);
  return response.json();
}

async function loadAssets() {
  const [manifest, graph, geojson, context] = await Promise.all([
    read('/assets/manifest.json'), read('/assets/track-graph.json'), read('/assets/corridor.geojson'), read('/osm-context.json'),
  ]);
  const [cab, middle, trackProfile, stopEvidence, subtitles, ...stationMetadata] = await Promise.all([
    read(`/assets/${manifest.train.cabMetadata}`),
    read(`/assets/${manifest.train.middleMetadata}`),
    read(`/assets/${manifest.trackModule.metadata}`),
    read(`/assets/${manifest.stopEvidence}`),
    read(`/assets/${manifest.announcements.subtitles}`),
    ...manifest.stations.map(station => read(`/assets/${station.metadata}`)),
  ]);
  const nodes = new Map(graph.nodes.map(node => [node.id, new THREE.Vector3(...node.position)]));
  const routes = graph.routes.map(route => ({ ...route, points: route.samples.map(sample => nodes.get(sample.nodeId)) }));
  const rawTracks = context.elements.filter(element => element.type === 'way' &&
    element.tags.railway === 'rail' && element.tags.usage === 'main' &&
    element.tags.name === 'Jalur Kereta Api Jakarta Kota–Bogor' && !element.tags.service)
    .map(element => ({ id: element.id, points: element.geometry.map(({ lon, lat }) => project(lon, lat, graph.reference)) }));
  const library = [{ id: 'track-straight', label: 'Rel, bantalan dan ballast', category: 'rail', levels: manifest.trackModule.levels }, ...manifest.library];
  return { manifest, graph, routes, nodes, geojson, rawTracks, train: { cab, middle }, stationMetadata, trackProfile, stopEvidence, subtitles, library };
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
  const library = active === 'library';
  const item = library ? libraryAsset() : null;
  $('view-type').textContent = library ? categoryLabels[item.category] : corridor ? 'KORIDOR' : active === 'train' ? 'MODEL KRL' : 'STASIUN';
  $('view-title').textContent = library ? item.label : corridor ? 'Depok–Bojong Gede' : active === 'train' ? modelLabels[$('train-model').value] : stationNames[stationIndex];
  $('station-controls').hidden = stationIndex < 0;
  $('cc0-context-control').hidden = !cc0Enabled();
  $('cc0-vehicle-control').hidden = !cc0Enabled() || $('cc0-context').value !== 'vehicle';
  $('cc0-gate-control').hidden = !cc0Enabled() || $('cc0-context').value !== 'crossing';
  $('cc0-fit-note').hidden = !cc0Enabled();
  $('prefab-legend').textContent = cc0Enabled() ? 'Peron CC0' : 'Prefab sintetis';
  $('corridor-controls').hidden = !corridor;
  $('library-controls').hidden = !library;
  $('train-controls').hidden = corridor || library;
  $('train-model-control').hidden = active !== 'train';
  $('train-livery-control').hidden = active !== 'train';
  $('viewport-key').hidden = active === 'train' || library;
  $('viewport-key').querySelectorAll(':scope > span').forEach((item, i) => { item.hidden = corridor && i > 0; });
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

function reportPlatform(results, stationIndex, trackIndex, mappedSpacing, nominalSpacing, cc0) {
  for (const [side, result] of Object.entries(results)) {
    const output = $(`gap-${side}`);
    const range = result.count
      ? `${numeric.format(result.nearest)}${result.farthest - result.nearest >= .01 ? `–${numeric.format(result.farthest)}` : ''} m`
      : '—';
    output.textContent = range;
    const help = document.createElement('small');
    const prefab = result.prefab === null ? '—' : `${numeric.format(result.prefab)} m`;
    help.textContent = `OSM ${result.count}/${result.total} pintu · ${cc0 ? 'peron CC0' : 'prefab'} ${prefab}`;
    help.className = 'field-note';
    help.style.display = 'block';
    output.append(help);
  }
  $('track-spacing').textContent = `Jarak sumbu rel di marker: OSM ${numeric.format(mappedSpacing)} m · acuan prefab ${numeric.format(nominalSpacing)} m.`;
  $('platform-note').textContent = 'Potongan horizontal di tengah tiap pintu, hingga 12 m ke samping. Angka negatif berarti tepi masuk ke lebar model.';
  const evidence = assets.stopEvidence.stations[stationIndex].tracks[trackIndex];
  const mapped = evidence.mappedStop;
  const reference = $('mapped-stop-link');
  reference.href = `https://www.openstreetmap.org/node/${mapped.osmNodeId}`;
  reference.textContent = 'Titik berhenti terpetakan';
  $('mapped-stop-offset').textContent = ` berjarak ${numeric.format(mapped.distanceAlongRailFromSimulationMarkerMeters)} m dari marker simulasi, diukur sepanjang rel. Marker operasional belum terverifikasi.`;
  const deckHeight = assets.stationMetadata[stationIndex].platformHeightMeters;
  $('platform-height-evidence').textContent = `Tinggi deck prefab ${numeric.format(deckHeight)} m dari kepala rel pada model. Tinggi peron aktual belum terverifikasi.`;
  if (cc0) {
    const factor = numeric.format(cc0.railScale * 100);
    $('cc0-fit-note').textContent = `Deck uji ${numeric.format(deckHeight)} m. Skala melintang rel ${factor}% untuk sepur 1.067 mm. ${cc0.companion.label} di adegan sintetis.`;
  }
  const trackStop = assets.routes[trackIndex].stops[stationIndex];
  $('scene-info').textContent = `Jalur ${trackIndex + 1} · KM ${numeric.format(trackStop.chainageMeters / 1000)} · marker berhenti simulasi`;
}

async function renderTrain(world) {
  const variant = $('train-model').value;
  const livery = assets.manifest.train.liveries[$('train-livery').selectedIndex];
  const level = livery[variant][Number($('train-lod').value)];
  const model = await loadModel(level.file);
  world.add(ground(80, 80), rails([new THREE.Vector3(0, 0, -28), new THREE.Vector3(0, 0, 28)],
    { selected: true, profile: assets.trackProfile }), model.root);
  return {
    setup: { target: new THREE.Vector3(0, 1.5, 0), distance: 27, orbit: [1.0, .48, .78] },
    model, metadata: assets.train[variant],
    info: `${level.triangles.toLocaleString('id-ID')} triangle · LOD ${level.lod} · ${livery.label}`,
  };
}

async function renderStation(world, index) {
  const trackIndex = Number($('track-select').value);
  const lod = Number($('train-lod').value);
  const stationLod = Number($('station-lod').value);
  const details = assets.manifest.stations[index].levels[stationLod];
  const useCc0 = cc0Enabled();
  const context = $('cc0-context').value;
  const metadata = assets.train.cab;
  const frame = stationFrame(assets.routes, index);
  const trainPosition = frame.trackCenters[trackIndex];
  const stationMetadata = assets.stationMetadata[index];
  const [model, variant] = await Promise.all([
    loadModel(assets.manifest.train.cab[lod].file),
    useCc0 ? createCc0Preview({ library: assets.library, vehicleId: $('cc0-vehicle').value, lod: stationLod,
      context, raised: $('cc0-gate-raised').checked,
      train: trainPosition, station: stationMetadata, track: trackIndex, trackProfile: assets.trackProfile })
      : loadModel(details.file),
  ]);
  model.root.position.copy(trainPosition);
  const mapped = mappedPlatforms(assets.geojson, assets.graph.reference, ids[index], frame.local);
  const osm = platformOverlay(mapped);
  const floor = ground(310, 62);
  if (useCc0) floor.position.y = variant.groundY + .512;
  world.add(floor);
  const testWays = assets.routes.map(route => assets.graph.stations[index].stops
    .find(stop => stop.id === route.stops[index].nodeId).osmWayId);
  for (const raw of assets.rawTracks) {
    const points = clipRail(raw.points.map(frame.local), 125).filter(point => Math.abs(point.x) < 35);
    const track = testWays.indexOf(raw.id);
    if (useCc0 && track === trackIndex) continue;
    if (points.length > 1) world.add(rails(points,
      { context: track < 0, selected: track === trackIndex, profile: assets.trackProfile }));
  }
  const deck = useCc0 ? variant.deck : variant.root;
  if (useCc0) world.add(variant.rails, variant.companion.group);
  world.add(deck, model.root, osm);
  const target = trainPosition.clone().setY(1);
  if (useCc0 && context === 'crossing') target.z += 11;
  if (useCc0 && context === 'depot') target.x += Math.sign(target.x) * 8;
  if (useCc0 && context === 'npc') target.x = stationMetadata.platformInnerEdgesX[trackIndex];
  const distance = !useCc0 || ['crossing', 'depot'].includes(context) ? 50 : context === 'npc' ? 20 : 34;
  const orbit = useCc0 && context === 'npc'
    ? [Math.sign(trainPosition.x), .46, 0]
    : [Math.sign(trainPosition.x) * 1.05, .65, .82];
  return {
    setup: { target, distance, orbit },
    model, metadata, trainPosition, index, trackIndex,
    groups: { prefab: deck, osm }, cc0: useCc0 ? variant : null,
    results: comparePlatforms(mapped, trainPosition, metadata.doors, useCc0 ? variant.edges : stationMetadata.platformEdges),
    mappedSpacing: Math.abs(frame.trackCenters[0].x - frame.trackCenters[1].x),
    nominalSpacing: Math.abs(stationMetadata.trackCenterOffsetsX[0] - stationMetadata.trackCenterOffsetsX[1]),
  };
}

async function renderLibrary(world) {
  const asset = libraryAsset();
  const level = asset.levels[$('library-lod').selectedIndex];
  const { root, animations } = await loadModel(level.file);
  const bounds = new THREE.Box3().setFromObject(root);
  const size = bounds.getSize(new THREE.Vector3());
  const target = bounds.getCenter(new THREE.Vector3());
  const extent = Math.max(size.x, size.y, size.z);
  const floor = ground(Math.max(4, extent * 1.4), 20);
  floor.position.y = bounds.min.y + .512;
  world.add(floor, root);
  return {
    setup: { target, distance: extent * 1.7, orbit: [1.1, .7, 1] },
    info: `LOD ${level.lod} · ${level.triangles.toLocaleString('id-ID')} triangle · ${asset.license ? `${asset.provenance} · CC0` : 'Model sintetis'}`,
    ...(animations.length && { animation: { root, clip: animations[0] } }),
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
  $('benchmark-result').textContent = '';
  const view = active;
  const stationIndex = ids.indexOf(view);
  activeDoor = null;
  libraryMotion?.mixer.stopAllAction();
  libraryMotion = null;
  $('library-motion').hidden = true;
  updateDoorButtons();
  updateViewControls();
  viewport.setAttribute('aria-busy', 'true');
  status.hidden = false;
  status.textContent = 'Memuat aset 3D…';
  try {
    const world = new THREE.Group();
    const item = view === 'train' ? await renderTrain(world)
      : view === 'library' ? await renderLibrary(world)
      : stationIndex >= 0 ? await renderStation(world, stationIndex) : renderCorridor(world);
    if (currentRevision !== revision) return;
    scene.setWorld(world, item.setup);
    scene.setCamera(cameraMode);
    groups = item.groups ?? {};
    if (item.animation) {
      const mixer = new THREE.AnimationMixer(item.animation.root);
      const action = mixer.clipAction(item.animation.clip).setLoop(THREE.LoopOnce, 1);
      libraryMotion = { mixer, action };
      $('library-motion').textContent = `Putar animasi · ${item.animation.clip.name}`;
      $('library-motion').hidden = false;
    }
    doorLabels = [];
    if (item.model) {
      activeDoor = doorPlayback(item.model);
      addDoorLabels(item.metadata, item.trainPosition ?? new THREE.Vector3());
    }
    for (const marker of item.markers ?? []) scene.label(marker.name, marker.point, { action: () => selectView(marker.id) });
    if (item.results) reportPlatform(item.results, item.index, item.trackIndex, item.mappedSpacing, item.nominalSpacing, item.cc0);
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
  if (active === 'library') stopSound();
  active = view;
  useCamera(view === 'corridor' ? 'top' : 'orbit');
  void renderView();
}

function stopSound() {
  const player = audioPlayer;
  audioPlayer = null;
  player?.pause();
  $('audio-stop').hidden = true;
  $('audio-status').textContent = '';
}

function playSound(id) {
  const clip = assets.manifest.audio.find(item => item.id === id);
  if (!clip) return;
  playClip(clip);
}

function playClip(clip) {
  stopSound();
  const player = new Audio(`/assets/${clip.file}`);
  audioPlayer = player;
  player.addEventListener('ended', () => {
    if (audioPlayer === player) stopSound();
  });
  void player.play().then(() => {
    if (audioPlayer !== player || active !== 'library') return;
    $('audio-status').textContent = `Sedang memutar ${clip.label.toLowerCase()}.`;
    $('audio-stop').hidden = false;
  }, () => {
    if (audioPlayer !== player) return;
    stopSound();
    $('audio-status').textContent = `Audio “${clip.label}” gagal diputar.`;
  });
}

function setupAnnouncements() {
  const station = $('announcement-station');
  const cue = $('announcement-cue');
  const options = [
    ...ids.map((id, index) => [id, stationNames[index]]),
    ...assets.manifest.library.filter(item => item.routes).map(item => [item.id.slice('station-'.length), item.label]),
  ].sort((a, b) => a[1].localeCompare(b[1], 'id'));
  for (const [id, label] of options) station.add(new Option(label, id));
  station.value = 'depok';
  const update = () => {
    $('announcement-text').textContent = assets.subtitles.stations[station.value][cue.value];
  };
  station.addEventListener('change', update);
  cue.addEventListener('change', update);
  $('announcement-play').addEventListener('click', () => {
    playClip({
      file: assets.manifest.announcements.files[station.value][cue.value],
      label: `pengumuman ${station.options[station.selectedIndex].label}`,
    });
  });
  update();
}

function startInterface() {
  for (const livery of assets.manifest.train.liveries) $('train-livery').add(new Option(livery.label, livery.id));
  const line = $('library-line');
  line.add(new Option('Semua aset', ''));
  for (const name of new Set(assets.library.flatMap(asset => asset.routes ?? []))) {
    line.add(new Option(name, name));
  }
  line.add(new Option('Kit bersama', 'shared'));
  line.add(new Option('Kit CC0', 'cc0'));
  for (const asset of assets.library.filter(item => item.license === 'CC0-1.0' && item.category === 'vehicle')) {
    $('cc0-vehicle').add(new Option(asset.label, asset.id));
  }
  const updateLibrary = () => {
    const asset = libraryAsset();
    $('library-lod').replaceChildren(...asset.levels.map(level => new Option(`LOD ${level.lod}`, level.lod)));
    $('library-routes').textContent = asset.routes ? `Lintas ${asset.routes.join(' · ')}` : 'Aset bersama untuk V1.';
  };
  const updateLibraryLine = () => {
    const select = $('library-model');
    const previous = select.value;
    const groups = new Map();
    for (const asset of assets.library) {
      const matches = line.value === 'shared' ? !asset.routes
        : line.value === 'cc0' ? asset.license === 'CC0-1.0' : asset.routes?.includes(line.value);
      if (line.value && !matches) continue;
      if (!groups.has(asset.category)) {
        const group = document.createElement('optgroup');
        group.label = categoryLabels[asset.category];
        groups.set(asset.category, group);
      }
      groups.get(asset.category).append(new Option(asset.label, asset.id));
    }
    select.replaceChildren(...groups.values());
    if (Array.from(select.options).some(option => option.value === previous)) select.value = previous;
    updateLibrary();
  };
  updateLibraryLine();
  line.addEventListener('change', () => {
    updateLibraryLine();
    void renderView();
  });
  $('library-motion').addEventListener('click', () => {
    libraryMotion?.action.reset().play();
    scene.invalidate();
  });
  for (const clip of assets.manifest.audio) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = `Putar ${clip.label.toLowerCase()}`;
    button.addEventListener('click', () => playSound(clip.id));
    $('audio-previews').append(button);
  }
  $('audio-stop').addEventListener('click', stopSound);
  setupAnnouncements();
  $('library-model').addEventListener('change', () => {
    updateLibrary();
    void renderView();
  });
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
  for (const id of ['train-model', 'train-lod', 'train-livery', 'track-select', 'station-lod', 'library-lod',
    'show-cc0-kit', 'cc0-context', 'cc0-vehicle', 'cc0-gate-raised']) {
    $(id).addEventListener('change', renderView);
  }
  for (const id of ['show-osm', 'show-prefab', 'show-door-markers']) $(id).addEventListener('change', layers);
  $('camera-top').addEventListener('click', () => useCamera('top'));
  $('camera-orbit').addEventListener('click', () => useCamera('orbit'));
  $('camera-reset').addEventListener('click', () => useCamera(cameraMode));
  $('look-left').addEventListener('click', () => useCamera('left'));
  $('look-right').addEventListener('click', () => useCamera('right'));
  for (const [side, button] of Object.entries(doorButtons)) button.addEventListener('click', () => {
    activeDoor?.toggle(side);
    if (activeDoor && $('door-sound').checked) playSound(activeDoor.states[side].open ? 'door-open' : 'door-close');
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
  const benchmarkButton = $('benchmark-start');
  const benchmarkResult = $('benchmark-result');
  benchmarkButton.hidden = !new URLSearchParams(location.search).has('benchmark');
  benchmarkButton.addEventListener('click', async () => {
    if (revision !== settledRevision || !status.hidden) {
      benchmarkResult.textContent = 'Tunggu sampai adegan siap.';
      return;
    }
    const currentRevision = revision;
    benchmarkButton.disabled = true;
    benchmarkResult.textContent = 'Mengukur render…';
    try {
      const { p50, p95, calls, triangles, width, height, gpu } = await sampleRender(scene, () => revision === currentRevision);
      benchmarkResult.textContent = `p50 ${numeric.format(p50)} ms · p95 ${numeric.format(p95)} ms · ${calls} draw calls · ${triangles} segitiga · ${width} × ${height} px · ${gpu}`;
    } catch (error) {
      if (revision === currentRevision) benchmarkResult.textContent = error.message;
    } finally {
      benchmarkButton.disabled = false;
    }
  });
  let previous;
  function frame(now) {
    const delta = previous === undefined ? 0 : Math.min(.1, (now - previous) / 1000);
    previous = now;
    if (activeDoor && Object.values(activeDoor.states).some(state => state.motion)) {
      if (activeDoor.update(delta)) updateDoorButtons();
      scene.invalidate();
    }
    if (libraryMotion?.action.isRunning()) {
      libraryMotion.mixer.update(delta);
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
