import { palette } from '../source-art/depok-bojonggede/models.mjs';
import { sampleProfile } from '../viewer/public/station-frame.js';

const tau = Math.PI * 2;

function addTriangle(mesh, vertices, normal) {
  for (const [index, vertex] of vertices.entries()) {
    mesh.positions.push(...vertex);
    mesh.normals.push(...(Array.isArray(normal[0]) ? normal[index] : normal));
  }
}

function addBoxSegment(mesh, { center, size }, offsets, caps) {
  const slope = (offsets[1] - offsets[0]) / size[2];
  for (let axis = 0; axis < 3; axis++) {
    const u = (axis + 1) % 3;
    const v = (axis + 2) % 3;
    for (const sign of [-1, 1]) {
      if (axis === 2 && !caps[sign < 0 ? 0 : 1]) continue;
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
        const point = [...center];
        point[axis] += size[axis] / 2 * sign;
        point[u] += size[u] / 2 * a;
        point[v] += size[v] / 2 * b;
        point[0] += offsets[0] + slope * (point[2] - center[2] + size[2] / 2);
        return point;
      });
      if (sign < 0) corners.reverse();
      const normal = [0, 0, 0];
      normal[axis] = sign;
      if (axis === 0) {
        const length = Math.hypot(1, slope);
        normal[0] /= length;
        normal[2] = -sign * slope / length;
      }
      addTriangle(mesh, [corners[0], corners[1], corners[2]], normal);
      addTriangle(mesh, [corners[0], corners[2], corners[3]], normal);
    }
  }
}

function addBox(mesh, shape, path) {
  if (!path) {
    addBoxSegment(mesh, shape, [0, 0], [true, true]);
    return;
  }
  const [x, y, z] = shape.center;
  const [width, height, depth] = shape.size;
  const min = z - depth / 2, max = z + depth / 2;
  const cuts = [min, ...path.map(point => point[0]).filter(value => value > min && value < max), max];
  for (let i = 1; i < cuts.length; i++) {
    const from = cuts[i - 1], to = cuts[i];
    addBoxSegment(mesh, { center: [x, y, (from + to) / 2], size: [width, height, to - from] },
      [sampleProfile(path, from), sampleProfile(path, to)], [i === 1, i === cuts.length - 1]);
  }
}

function addCylinder(mesh, { center: [x, y, z], radius, width, segments }) {
  const left = x - width / 2;
  const right = x + width / 2;
  for (let i = 0; i < segments; i++) {
    const a = i * tau / segments;
    const b = (i + 1) * tau / segments;
    const na = [0, Math.cos(a), Math.sin(a)];
    const nb = [0, Math.cos(b), Math.sin(b)];
    const at = (end, normal) => [end, y + radius * normal[1], z + radius * normal[2]];
    const la = at(left, na), lb = at(left, nb), ra = at(right, na), rb = at(right, nb);
    addTriangle(mesh, [la, lb, rb], [na, nb, nb]);
    addTriangle(mesh, [la, rb, ra], [na, nb, na]);
    addTriangle(mesh, [[left, y, z], lb, la], [-1, 0, 0]);
    addTriangle(mesh, [[right, y, z], ra, rb], [1, 0, 0]);
  }
}

function addPrism(mesh, { section, length }) {
  const front = section.map(([x, y]) => [x, y, length / 2]);
  const back = section.map(([x, y]) => [x, y, -length / 2]);
  for (let i = 1; i < section.length - 1; i++) {
    addTriangle(mesh, [front[0], front[i], front[i + 1]], [0, 0, 1]);
    addTriangle(mesh, [back[0], back[i + 1], back[i]], [0, 0, -1]);
  }
  for (const [i, [x, y]] of section.entries()) {
    const j = (i + 1) % section.length;
    const [nextX, nextY] = section[j];
    const dx = nextX - x, dy = nextY - y;
    const edgeLength = Math.hypot(dx, dy);
    const normal = [dy / edgeLength, -dx / edgeLength, 0];
    addTriangle(mesh, [front[i], back[i], back[j]], normal);
    addTriangle(mesh, [front[i], back[j], front[j]], normal);
  }
}

const shapes = { boxes: addBox, cylinders: addCylinder, prisms: addPrism };

export function encodeGlb(parts) {
  const used = new Set(parts.flatMap(part =>
    Object.keys(shapes).flatMap(key => (part[key] ?? []).map(shape => shape.material))));
  const materials = Object.entries(palette).filter(([name]) => used.has(name));
  const materialIndices = new Map(materials.map(([name], index) => [name, index]));
  const gltf = {
    asset: { version: '2.0', generator: 'Lintas KRL asset build' },
    scene: 0, scenes: [{ nodes: [] }], nodes: [], meshes: [],
    buffers: [{ byteLength: 0 }], bufferViews: [], accessors: [],
    materials: materials.map(([name, { rgb, alpha = 1, metal = 0, emissive }]) => ({
      name, pbrMetallicRoughness: { baseColorFactor: [...rgb, alpha], metallicFactor: metal, roughnessFactor: 0.65 },
      ...(alpha < 1 && { alphaMode: 'BLEND', doubleSided: true }),
      ...(emissive && { emissiveFactor: rgb.map(channel => channel * 0.45) }),
    })),
  };
  const blobs = [];
  let bytes = 0;
  let triangles = 0;
  function accessor(values, type, target, bounds = false) {
    const data = Buffer.alloc(values.length * 4);
    values.forEach((value, i) => data.writeFloatLE(value, i * 4));
    const size = { SCALAR: 1, VEC3: 3, VEC4: 4 }[type];
    const item = { bufferView: blobs.length, componentType: 5126, count: values.length / size, type };
    if (bounds) {
      item.min = Array(size).fill(Infinity);
      item.max = Array(size).fill(-Infinity);
      for (const [i, value] of values.entries()) {
        const axis = i % size;
        item.min[axis] = Math.min(item.min[axis], value);
        item.max[axis] = Math.max(item.max[axis], value);
      }
    }
    gltf.bufferViews.push({ buffer: 0, byteOffset: bytes, byteLength: data.length, ...(target && { target }) });
    blobs.push(data);
    bytes += data.length;
    return gltf.accessors.push(item) - 1;
  }

  for (const part of parts) {
    const grouped = new Map();
    for (const [key, add] of Object.entries(shapes)) {
      for (const object of part[key] ?? []) {
        if (!grouped.has(object.material)) grouped.set(object.material, { positions: [], normals: [] });
        add(grouped.get(object.material), object, part.path);
      }
    }
    const primitives = [];
    for (const [material, { positions, normals }] of grouped) {
      triangles += positions.length / 9;
      primitives.push({
        attributes: { POSITION: accessor(positions, 'VEC3', 34962, true), NORMAL: accessor(normals, 'VEC3', 34962) },
        material: materialIndices.get(material),
      });
    }
    const node = { name: part.name, translation: part.position, ...(part.extras && { extras: part.extras }) };
    if (primitives.length) node.mesh = gltf.meshes.push({ primitives }) - 1;
    gltf.scenes[0].nodes.push(gltf.nodes.push(node) - 1);
  }

  const animated = parts.filter(part => part.doorSide);
  if (animated.length) {
    const times = accessor([0, 1], 'SCALAR', undefined, true);
    gltf.animations = [];
    for (const side of ['left', 'right']) for (const direction of ['Open', 'Close']) {
      const animation = { name: `Doors_${side}_${direction}`, channels: [], samplers: [] };
      for (const part of animated.filter(item => item.doorSide === side)) {
        const [x, y, z] = part.position;
        const opened = [x, y, z + part.openOffset];
        const samples = direction === 'Open' ? [...part.position, ...opened] : [...opened, ...part.position];
        const sampler = animation.samplers.push({ input: times, output: accessor(samples, 'VEC3'), interpolation: 'LINEAR' }) - 1;
        animation.channels.push({ sampler, target: { node: parts.indexOf(part), path: 'translation' } });
      }
      gltf.animations.push(animation);
    }
  }

  const rotations = new Map();
  for (const [node, part] of parts.entries()) {
    for (const { name, times, axis, angles } of part.rotationClips ?? []) {
      if (!rotations.has(name)) rotations.set(name, { name, channels: [], samplers: [] });
      const animation = rotations.get(name);
      const samples = angles.flatMap(angle => [
        ...axis.map(component => component * Math.sin(angle / 2)), Math.cos(angle / 2),
      ]);
      const sampler = animation.samplers.push({
        input: accessor(times, 'SCALAR', undefined, true),
        output: accessor(samples, 'VEC4'),
        interpolation: 'LINEAR',
      }) - 1;
      animation.channels.push({ sampler, target: { node, path: 'rotation' } });
    }
  }
  if (rotations.size) (gltf.animations ??= []).push(...rotations.values());

  gltf.buffers[0].byteLength = bytes;
  const json = Buffer.from(JSON.stringify(gltf));
  const padded = Buffer.alloc(Math.ceil(json.length / 4) * 4, 0x20);
  json.copy(padded);
  const header = Buffer.alloc(20);
  header.write('glTF', 0, 'ascii');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(header.length + padded.length + 8 + bytes, 8);
  header.writeUInt32LE(padded.length, 12);
  header.write('JSON', 16, 'ascii');
  const binHeader = Buffer.alloc(8);
  binHeader.writeUInt32LE(bytes, 0);
  binHeader.write('BIN\0', 4, 'ascii');
  return { buffer: Buffer.concat([header, padded, binHeader, ...blobs]), triangles };
}
