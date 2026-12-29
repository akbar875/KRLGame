import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { station, stations, train } from '../source-art/depok-bojonggede/models.mjs';
import { buildCorridor } from './build-krl-corridor.mjs';
import { encodeGlb } from './write-glb.mjs';

const output = new URL('../runtime-assets/depok-bojonggede/', import.meta.url);
const source = new URL('../source-art/depok-bojonggede/', import.meta.url);
const entries = [];
const original = 'Original Lintas KRL, produced for this workspace';
const currentStatus = 'PREPRODUCTION';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const json = data => JSON.stringify(data, null, 2) + '\n';

async function emit(file, data, attributes) {
  const bytes = Buffer.isBuffer(data) ? data : Buffer.from(json(data));
  await writeFile(new URL(file, output), bytes);
  entries.push({ file, bytes: bytes.length, sha256: sha256(bytes), status: currentStatus, ...attributes });
}

async function modelGroup(base, makeModel, lods) {
  const levels = [];
  for (const lod of lods) {
    const { parts, metadata } = makeModel(lod);
    const { buffer, triangles } = encodeGlb(parts);
    const file = `${base}-lod${lod}.glb`;
    levels.push({ file, triangles, lod });
    await emit(file, buffer, { category: 'model', lod, triangles, provenance: original });
    if (lod === 0) await emit(`${base}.json`, metadata, { category: 'model-metadata', provenance: original });
  }
  return levels;
}

const sourceBytes = await readFile(new URL('osm-overpass.json', source));
const { runtime, geojson } = buildCorridor(JSON.parse(sourceBytes));
await mkdir(output, { recursive: true });
const cab = await modelGroup('krl-cab-car', lod => train(true, lod), [0, 1, 2, 3]);
const middle = await modelGroup('krl-middle-car', lod => train(false, lod), [0, 1, 2, 3]);
const stationAssets = [];
for (const config of stations) {
  const levels = await modelGroup(`station-${config.id}`, lod => station(config, lod), [0, 1]);
  stationAssets.push({ id: config.id, levels, metadata: `station-${config.id}.json` });
}

const osm = { provenance: 'OpenStreetMap via Overpass API', attribution: runtime.attribution, license: runtime.license, licenseUrl: runtime.licenseUrl };
await emit('track-graph.json', runtime, { category: 'rail-graph', ...osm });
await emit('corridor.geojson', geojson, { category: 'geographic-reference', ...osm });

await writeFile(new URL('manifest.json', output), json({
  schemaVersion: 1, packId: 'depok-bojonggede', status: currentStatus,
  axes: 'Metres, glTF Y up, train nose +Z. Nominal dimensions and layout are synthetic.',
  osmSource: {
    endpoint: 'https://overpass-api.de/api/interpreter',
    snapshot: '../../source-art/depok-bojonggede/osm-overpass.json',
    query: '../../source-art/depok-bojonggede/corridor.overpassql',
    timestamp: runtime.osmTimestamp, sha256: sha256(sourceBytes), ...osm,
  },
  train: {
    id: 'krl-komuter-modular', accuracyClass: 'original-fictional',
    cab, middle, cabMetadata: 'krl-cab-car.json', middleMetadata: 'krl-middle-car.json',
    exampleConsist: { accuracyClass: 'synthetic', units: [
      { model: 'cab', count: 1, yawRadians: 0 },
      { model: 'middle', count: 6, yawRadians: 0 },
      { model: 'cab', count: 1, yawRadians: Math.PI },
    ] },
  },
  stations: stationAssets,
  files: entries,
}));

console.log(`${entries.length} files plus manifest`);
for (const route of runtime.routes) {
  console.log(route.id, route.distanceMeters, route.stops.map(stop => `${stop.stationId} ${stop.chainageMeters} m`).join(' / '));
}
