import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { KTX2Loader } from 'three/addons/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const railColor = 0x6ed9eb;
const lightRail = 0xb6edf2;
const mutedRail = 0x537e85;
const osmColor = 0xf877e7;
const up = new THREE.Vector3(0, 1, 0);
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const pendingModels = new Map();

export async function loadModel(file) {
  if (!pendingModels.has(file)) {
    pendingModels.set(file, loader.loadAsync(`/assets/${file}`).catch(error => {
      pendingModels.delete(file);
      throw error;
    }));
  }
  const gltf = await pendingModels.get(file);
  const clone = gltf.scene.clone(true);
  clone.traverse(object => { if (object.isMesh) object.userData.sharedModel = true; });
  return { root: clone, animations: gltf.animations };
}

function mesh(geometry, material) {
  return new THREE.Mesh(geometry, material);
}

function outline(points, color, height) {
  return new THREE.Line(
    new THREE.BufferGeometry().setFromPoints(points.map(point => new THREE.Vector3(point.x, height, point.z))),
    new THREE.LineBasicMaterial({ color, depthTest: false }),
  );
}

function strip(points, width, offset, height, color) {
  const vertices = [];
  const edges = points.map((point, index) => {
    const direction = points[Math.min(index + 1, points.length - 1)].clone().sub(points[Math.max(0, index - 1)]).normalize();
    const normal = new THREE.Vector3(direction.z, 0, -direction.x);
    const make = x => point.clone().addScaledVector(normal, x).setY(height);
    return [make(offset - width / 2), make(offset + width / 2)];
  });
  for (let i = 1; i < edges.length; i++) {
    const [a, b] = edges[i - 1];
    const [c, d] = edges[i];
    for (const point of [a, c, b, b, c, d]) vertices.push(point.x, point.y, point.z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  return mesh(geometry, new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide }));
}

function sleepers(points, profile) {
  const positions = [];
  let remaining = 0;
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1], to = points[i];
    const length = from.distanceTo(to);
    if (!length) continue;
    const yaw = Math.atan2(to.x - from.x, to.z - from.z);
    while (remaining < length) {
      positions.push([from.clone().lerp(to, remaining / length), yaw]);
      remaining += profile.sleeperSpacingMeters;
    }
    remaining -= length;
  }
  const object = new THREE.InstancedMesh(
    new THREE.BoxGeometry(profile.sleeperWidthMeters, profile.sleeperHeightMeters, profile.sleeperDepthMeters),
    new THREE.MeshStandardMaterial({ color: 0x706963, roughness: .9 }),
    positions.length,
  );
  const transform = new THREE.Object3D();
  positions.forEach(([point, yaw], index) => {
    transform.position.copy(point).setY(-profile.railHeightMeters - profile.sleeperHeightMeters / 2);
    transform.rotation.y = yaw;
    transform.updateMatrix();
    object.setMatrixAt(index, transform.matrix);
  });
  object.instanceMatrix.needsUpdate = true;
  return object;
}

function sweep(points, section, material) {
  const rings = points.map((point, i) => {
    const tangent = points[Math.min(i + 1, points.length - 1)].clone().sub(points[Math.max(i - 1, 0)]).normalize();
    return section.map(([x, y]) => [point.x + tangent.z * x, y, point.z - tangent.x * x]);
  });
  const vertices = [];
  for (let i = 1; i < rings.length; i++) {
    for (let j = 0; j < section.length; j++) {
      const k = (j + 1) % section.length;
      const [a, b, c, d] = [rings[i - 1][j], rings[i - 1][k], rings[i][j], rings[i][k]];
      vertices.push(...a, ...b, ...c, ...b, ...d, ...c);
    }
  }
  for (let j = 1; j < section.length - 1; j++) {
    vertices.push(...rings[0][0], ...rings[0][j + 1], ...rings[0][j]);
    vertices.push(...rings.at(-1)[0], ...rings.at(-1)[j], ...rings.at(-1)[j + 1]);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  return mesh(geometry, material);
}

export function rails(points, { overview = false, context = false, selected = false, profile } = {}) {
  const group = new THREE.Group();
  if (points.length < 2) return group;
  if (overview) {
    group.add(strip(points, 15, 0, .10, selected ? lightRail : railColor));
  } else if (context) {
    group.add(strip(points, .10, -.534, -.011, mutedRail), strip(points, .10, .534, -.011, mutedRail));
  } else {
    const ballastTop = -profile.railHeightMeters - profile.sleeperHeightMeters;
    const ballastBase = ballastTop - profile.ballastDepthMeters;
    const ballast = new THREE.MeshStandardMaterial({ color: 0x645a50, roughness: 1 });
    const steel = new THREE.MeshStandardMaterial({ color: selected ? lightRail : railColor, metalness: .45, roughness: .36 });
    group.add(sweep(points, [
      [-profile.ballastBaseWidthMeters / 2, ballastBase], [profile.ballastBaseWidthMeters / 2, ballastBase],
      [profile.ballastTopWidthMeters / 2, ballastTop], [-profile.ballastTopWidthMeters / 2, ballastTop],
    ], ballast), sleepers(points, profile));
    for (const side of [-1, 1]) {
      const x = side * (profile.gaugeMeters + profile.railWidthMeters) / 2;
      const left = x - profile.railWidthMeters / 2;
      const right = x + profile.railWidthMeters / 2;
      group.add(sweep(points, [[left, -profile.railHeightMeters], [right, -profile.railHeightMeters], [right, 0], [left, 0]], steel));
    }
  }
  return group;
}

export function platformOverlay(platforms) {
  const group = new THREE.Group();
  for (const platform of platforms) {
    const [outer, ...holes] = platform.rings;
    if (platform.filled) {
      const xy = ring => ring.map(({ x, z }) => new THREE.Vector2(x, -z));
      const shape = new THREE.Shape(xy(outer));
      shape.holes = holes.map(ring => new THREE.Path(xy(ring)));
      const shapeMesh = mesh(new THREE.ShapeGeometry(shape), new THREE.MeshBasicMaterial({
        color: osmColor, side: THREE.DoubleSide, transparent: true, opacity: .19, depthWrite: false, depthTest: false,
      }));
      shapeMesh.rotation.x = -Math.PI / 2;
      shapeMesh.position.y = 1.19;
      shapeMesh.renderOrder = 15;
      group.add(shapeMesh);
    }
    for (const ring of platform.rings) {
      const line = outline(ring, osmColor, 1.23);
      line.renderOrder = 16;
      group.add(line);
    }
  }
  return group;
}

export function ground(size, divisions) {
  const floor = mesh(new THREE.PlaneGeometry(size, size), new THREE.MeshBasicMaterial({ color: 0x18272e }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = -.512;
  const grid = new THREE.GridHelper(size, divisions, 0x42656a, 0x2a3e45);
  grid.position.y = -.508;
  grid.material.depthWrite = false;
  return new THREE.Group().add(floor, grid);
}

export function stationPin(point) {
  const pin = mesh(new THREE.SphereGeometry(22, 16, 10), new THREE.MeshBasicMaterial({ color: 0xffce7f }));
  pin.position.copy(point).setY(20);
  return pin;
}

export function doorPlayback({ root, animations }) {
  const clips = Object.fromEntries(animations.map(clip => [clip.name, {
    duration: clip.duration,
    tracks: clip.tracks.map(track => ({
      node: root.getObjectByName(THREE.PropertyBinding.parseTrackName(track.name).nodeName),
      sample: track.createInterpolant(),
    })),
  }]));
  const states = Object.fromEntries(['left', 'right'].map(side => [side, { progress: 0, open: false, motion: false }]));

  function update(delta) {
    let finished = false;
    for (const [side, state] of Object.entries(states)) {
      if (!state.motion) continue;
      const opening = state.open;
      const clip = clips[`Doors_${side}_${opening ? 'Open' : 'Close'}`];
      state.progress = THREE.MathUtils.clamp(state.progress + delta / clip.duration * (opening ? 1 : -1), 0, 1);
      const time = (opening ? state.progress : 1 - state.progress) * clip.duration;
      for (const { node, sample } of clip.tracks) node.position.fromArray(sample.evaluate(time));
      if (state.progress === Number(opening)) {
        state.motion = false;
        finished = true;
      }
    }
    return finished;
  }

  return {
    states, update,
    toggle(side) {
      states[side].open = !states[side].open;
      states[side].motion = true;
    },
  };
}

export function createScene(viewport, labelLayer) {
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
  renderer.setClearColor(0x172429);
  loader.setKTX2Loader(new KTX2Loader()
    .setTranscoderPath('/three/examples/jsm/libs/basis/')
    .detectSupport(renderer));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  viewport.prepend(renderer.domElement);
  const scene = new THREE.Scene();
  const environment = new RoomEnvironment();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(environment, .04).texture;
  scene.environmentIntensity = .62;
  pmrem.dispose();
  environment.dispose();
  scene.add(new THREE.HemisphereLight(0xe2f7ff, 0x5b6868, 1.22));
  const sun = new THREE.DirectionalLight(0xffecd7, 2);
  sun.position.set(-11, 18, 8);
  scene.add(sun);
  const camera = new THREE.PerspectiveCamera(42, 1, .06, 1000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = .13;
  controls.maxPolarAngle = Math.PI / 2 - .025;
  let world;
  let labels = [];
  let setup;
  let mode = 'orbit';
  let dimensions = { width: 0, height: 0 };
  let dirty = true;
  const invalidate = () => { dirty = true; };
  controls.addEventListener('change', invalidate);
  const projected = new THREE.Vector3();
  const observer = new ResizeObserver(([entry]) => {
    const { width, height } = entry.contentRect;
    if (!width || !height) return;
    const firstSize = !dimensions.width;
    dimensions = { width, height };
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    invalidate();
    if (firstSize && setup) setCamera(mode);
  });
  observer.observe(viewport);

  function setCamera(next = mode) {
    mode = next;
    const { target, distance, orbit, overview } = setup;
    const scale = Math.max(1, .90 / camera.aspect);
    const top = new THREE.Vector3(0, 1, .0005);
    const side = mode === 'left' ? [1, .20, .21] : mode === 'right' ? [-1, .20, .21] : orbit;
    const direction = mode === 'top' ? top : new THREE.Vector3(...side).normalize();
    controls.enableRotate = mode !== 'top';
    controls.target.copy(target);
    controls.minDistance = overview ? 270 : 2;
    controls.maxDistance = overview ? distance * 4 : 530;
    camera.near = overview ? 15 : .06;
    camera.far = overview ? distance * 8 : 1250;
    camera.up.copy(up);
    camera.position.copy(target).addScaledVector(direction, distance * scale);
    camera.updateProjectionMatrix();
    controls.update();
    invalidate();
  }

  function setWorld(item, options) {
    if (world) {
      world.traverse(object => {
        if (!object.userData.sharedModel) {
          object.geometry?.dispose();
          object.material?.dispose();
        }
      });
      scene.remove(world);
    }
    world = item;
    scene.add(world);
    labelLayer.replaceChildren();
    labels = [];
    setup = options;
    setCamera(mode);
  }

  function label(text, position, { action, kind } = {}) {
    const tag = document.createElement(action ? 'button' : 'span');
    tag.className = 'world-label';
    tag.textContent = text;
    tag.dataset.kind = kind ?? 'station';
    if (action) {
      tag.type = 'button';
      tag.addEventListener('click', action);
    }
    labelLayer.append(tag);
    labels.push({ tag, position });
    return tag;
  }

  function draw() {
    controls.update();
    if (!dirty) return;
    dirty = false;
    renderer.render(scene, camera);
    for (const { tag, position } of labels) {
      projected.copy(position).project(camera);
      const onScreen = projected.z >= -1 && projected.z <= 1 && Math.abs(projected.x) < 1 && Math.abs(projected.y) < 1;
      tag.style.visibility = onScreen ? 'visible' : 'hidden';
      tag.style.left = `${(1 + projected.x) * dimensions.width / 2}px`;
      tag.style.top = `${(1 - projected.y) * dimensions.height / 2}px`;
    }
  }

  function renderStats() {
    const { calls, triangles } = renderer.info.render;
    const { width, height } = renderer.domElement;
    const context = renderer.getContext();
    const debugInfo = context.getExtension('WEBGL_debug_renderer_info');
    const gpu = debugInfo ? context.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) : 'GPU tidak terdeteksi';
    return { calls, triangles, width, height, gpu };
  }

  return { draw, label, setWorld, setCamera, invalidate, renderStats };
}
