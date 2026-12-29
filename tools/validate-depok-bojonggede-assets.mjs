import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const root = new URL('../runtime-assets/depok-bojonggede/', import.meta.url);
const read = file => readFile(new URL(file, root));
const readJson = async file => JSON.parse(await read(file));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const manifest = await readJson('manifest.json');
const tracked = manifest.files.map(asset => asset.file);
assert.deepEqual((await readdir(root)).sort(), [...tracked, 'manifest.json'].sort());
assert.equal(hash(await read(manifest.osmSource.snapshot)), manifest.osmSource.sha256);

const validatorPath = process.argv[2];
const require = createRequire(import.meta.url);
const validator = validatorPath ? require(resolve(validatorPath)) : null;
let modelCount = 0;
let warnings = 0;

for (const asset of manifest.files) {
  const bytes = await read(asset.file);
  assert.equal(bytes.length, asset.bytes, asset.file);
  assert.equal(hash(bytes), asset.sha256, asset.file);
  if (!asset.file.endsWith('.glb')) continue;
  modelCount++;
  assert.equal(bytes.toString('ascii', 0, 4), 'glTF', asset.file);
  assert.equal(bytes.readUInt32LE(4), 2);
  assert.equal(bytes.readUInt32LE(8), bytes.length);
  const binStart = 20 + bytes.readUInt32LE(12);
  const gltf = JSON.parse(bytes.toString('utf8', 20, binStart));
  assert.equal(binStart + 8 + bytes.readUInt32LE(binStart), bytes.length);
  const triangleCount = gltf.meshes.flatMap(mesh => mesh.primitives)
    .reduce((total, primitive) => total + gltf.accessors[primitive.attributes.POSITION].count / 3, 0);
  assert.equal(triangleCount, asset.triangles, asset.file);
  if (asset.file.startsWith('krl')) {
    const model = await readJson(asset.file.replace(/-lod\d\.glb$/, '.json'));
    const animated = gltf.animations.flatMap(animation => animation.channels.map(channel => gltf.nodes[channel.target.node].name));
    assert.equal(gltf.animations.length, 4);
    for (const door of model.doors) {
      for (const leaf of door.leaves) assert.equal(animated.filter(name => name === leaf).length, 2);
    }
    for (const slots of [model.seatSlots, model.standingSlots]) {
      assert.equal(new Set(slots.map(JSON.stringify)).size, slots.length);
      assert(slots.every(([x, y, z]) => Math.abs(x) < 1.38 && y >= 1.15 && Math.abs(z) < 9.75));
    }
  }
  if (!validator) continue;
  const { issues } = await validator.validateBytes(new Uint8Array(bytes), { uri: asset.file });
  assert.equal(issues.numErrors, 0, `${asset.file}: ${JSON.stringify(issues.messages)}`);
  if (issues.numWarnings) {
    warnings += issues.numWarnings;
    console.log(asset.file, issues.messages.filter(message => message.severity === 1));
  }
}

const graph = await readJson('track-graph.json');
const nodes = new Map(graph.nodes.map(node => [node.id, node]));
const edges = new Map(graph.edges.map(edge => [edge.id, edge]));
assert.equal(graph.routes.length, 2);
assert.equal(edges.size, graph.edges.length);
const usedEdges = new Set();
for (const route of graph.routes) {
  assert.deepEqual(route.stops.map(stop => stop.stationId), ['depok', 'citayam', 'bojong-gede']);
  assert.equal(route.samples[0].chainageMeters, 0);
  assert.equal(route.samples.at(-1).chainageMeters, route.distanceMeters);
  assert(route.distanceMeters > 10000 && route.distanceMeters < 11000);
  assert.equal(route.samples.length, route.edgeIds.length + 1);
  for (const [index, id] of route.edgeIds.entries()) {
    assert(!usedEdges.has(id), id);
    usedEdges.add(id);
    const edge = edges.get(id);
    const [a, b] = route.samples.slice(index, index + 2);
    assert.deepEqual([a.nodeId, b.nodeId].sort(), [edge.from, edge.to].sort());
    assert(Math.abs(b.chainageMeters - a.chainageMeters - edge.lengthMeters) < 0.003, id);
    assert(nodes.has(a.nodeId) && nodes.has(b.nodeId), id);
  }
}
assert.equal(usedEdges.size, graph.edges.length);
const geojson = await readJson('corridor.geojson');
assert.equal(geojson.features.filter(feature => feature.properties.role === 'mapped-platform').length, 10);
assert.equal(geojson.attribution, graph.attribution);
console.log(`${modelCount} GLB, ${graph.routes.length} routes, ${graph.edges.length} connected segments, ${tracked.length} file checksums verified`);
if (validator) console.log(`Khronos glTF Validator: 0 errors, ${warnings} warnings`);
