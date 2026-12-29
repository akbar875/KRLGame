import { palette } from '../source-art/depok-bojonggede/models.mjs';

const tau = Math.PI * 2;

function addTriangle(mesh, vertices, normal) {
  for (const [index, vertex] of vertices.entries()) {
    mesh.positions.push(...vertex);
    mesh.normals.push(...(Array.isArray(normal[0]) ? normal[index] : normal));
  }
}

function addBox(mesh, { center, size }) {
  for (let axis = 0; axis < 3; axis++) {
    const u = (axis + 1) % 3;
    const v = (axis + 2) % 3;
    for (const sign of [-1, 1]) {
      const corners = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => {
        const point = [...center];
        point[axis] += size[axis] / 2 * sign;
        point[u] += size[u] / 2 * a;
        point[v] += size[v] / 2 * b;
        return point;
      });
      if (sign < 0) corners.reverse();
      const normal = [0, 0, 0];
      normal[axis] = sign;
      addTriangle(mesh, [corners[0], corners[1], corners[2]], normal);
      addTriangle(mesh, [corners[0], corners[2], corners[3]], normal);
    }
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

export function encodeGlb(parts) {
  const used = new Set(parts.flatMap(part => [...part.boxes, ...(part.cylinders ?? [])].map(shape => shape.material)));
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
    const size = type === 'VEC3' ? 3 : 1;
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
    for (const [objects, add] of [[part.boxes, addBox], [part.cylinders ?? [], addCylinder]]) {
      for (const object of objects) {
        if (!grouped.has(object.material)) grouped.set(object.material, { positions: [], normals: [] });
        add(grouped.get(object.material), object);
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
