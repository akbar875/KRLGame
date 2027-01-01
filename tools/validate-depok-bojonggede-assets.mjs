import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { sampleProfile, stationPlacement } from '../viewer/public/station-frame.js';
import { validateConsist } from './validate-krl-consist.mjs';
import { inspectPcmWave } from './read-pcm-wave.mjs';
import { countTriangles, readGlb } from './read-glb.mjs';
import { assertDistributionRights } from './release-asset-rights.mjs';
import { buildSchedule } from './build-krl-schedule.mjs';

const root = new URL('../runtime-assets/depok-bojonggede/', import.meta.url);
const read = file => readFile(new URL(file, root));
const readJson = async file => JSON.parse(await read(file));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const manifest = await readJson('manifest.json');
const tracked = manifest.files.map(asset => asset.file);
const files = new Map(manifest.files.map(asset => [asset.file, asset]));
const approvals = await readJson('../../source-art/depok-bojonggede/distribution-approvals.json');
const register = await read('../../docs/ASSET_REGISTER_LINTAS_KRL_V1.md');
for (const approval of approvals) {
  const entry = files.get(approval.file);
  assert(entry, approval.file);
  const [path, id] = approval.evidence.split(' · ');
  assert.equal(path, 'docs/ASSET_REGISTER_LINTAS_KRL_V1.md', approval.file);
  assert(id && register.includes(`| ${id} |`), approval.evidence);
}
assertDistributionRights(approvals.map(approval => files.get(approval.file)), approvals);
assert.deepEqual((await readdir(root)).sort(), [...tracked, 'manifest.json'].sort());
assert.equal(hash(await read(manifest.osmSource.snapshot)), manifest.osmSource.sha256);
for (const source of new Set(manifest.files.map(asset => asset.sourceMaster).filter(Boolean))) {
  assert((await read(source)).length > 0, source);
}

const validatorPath = process.argv[2];
const require = createRequire(import.meta.url);
const validator = validatorPath ? require(resolve(validatorPath)) : null;
let modelCount = 0;
let warnings = 0;
const documents = new Map();

for (const asset of manifest.files) {
  const bytes = await read(asset.file);
  assert.equal(bytes.length, asset.bytes, asset.file);
  assert.equal(hash(bytes), asset.sha256, asset.file);
  if (asset.category === 'audio-effect' || asset.category === 'audio-announcement') {
    assert.deepEqual(inspectPcmWave(bytes), asset.format, asset.file);
    assert(tracked.includes(asset.notice), asset.file);
    if (asset.category === 'audio-effect') {
      assert.equal(hash(await read(asset.originalFile)), asset.originalSha256, asset.file);
      assert(['CC0-1.0', 'LicenseRef-PD-author'].includes(asset.license), asset.file);
    }
  }
  if (asset.category === 'font') {
    assert.equal(bytes.toString('ascii', 0, 4), 'wOF2', asset.file);
    assert.equal(asset.license, 'OFL-1.1', asset.file);
    assert((await read(asset.notice)).includes('SIL OPEN FONT LICENSE'), asset.file);
  }
  if (asset.category === 'model' && asset.license === 'CC0-1.0') {
    assert.equal(hash(await read(asset.sourceMaster)), asset.sha256, asset.file);
    assert(tracked.includes(asset.notice), asset.file);
    assert(asset.originalDownload.startsWith('https://'), asset.file);
  }
  if (!asset.file.endsWith('.glb')) continue;
  modelCount++;
  const gltf = readGlb(bytes);
  documents.set(asset.file, gltf);
  assert.equal(countTriangles(gltf), asset.triangles, asset.file);
  assert(gltf.materials?.length > 0, asset.file);
  for (const resource of [...gltf.buffers, ...(gltf.images ?? [])]) assert(!resource.uri, asset.file);
  if (asset.file.startsWith('krl')) {
    const model = await readJson(asset.file.replace(/-lod\d\.glb$/, '.json'));
    const exterior = gltf.nodes.find(node => node.name === 'Exterior');
    assert.deepEqual(exterior.translation, [0, 0, 0], asset.file);
    const bounds = gltf.meshes[exterior.mesh].primitives.map(primitive => gltf.accessors[primitive.attributes.POSITION]);
    const rear = Math.min(...bounds.map(bound => bound.min[2]));
    const front = Math.max(...bounds.map(bound => bound.max[2]));
    const halfLength = model.lengthMeters / 2;
    assert(Math.abs(rear + halfLength) < .2 && Math.abs(front - halfLength) < .2, asset.file);
    const glass = gltf.materials.find(material => material.name === 'glass');
    assert.equal(glass?.alphaMode, 'BLEND', asset.file);
    assert(glass.pbrMetallicRoughness.baseColorFactor[3] < 1, asset.file);
    const animated = gltf.animations.flatMap(animation => animation.channels.map(channel => gltf.nodes[channel.target.node].name));
    assert.equal(gltf.animations.length, 4);
    for (const door of model.doors) {
      for (const leaf of door.leaves) assert.equal(animated.filter(name => name === leaf).length, 2);
      const [a, b] = door.leaves.map(name => gltf.nodes.find(node => node.name === name).translation);
      assert.deepEqual(a.slice(0, 2), door.position.slice(0, 2), door.leaves[0]);
      assert.deepEqual(b.slice(0, 2), door.position.slice(0, 2), door.leaves[1]);
      assert(Math.abs((a[2] + b[2]) / 2 - door.position[2]) < .001, door.leaves[0]);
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
    const codes = new Set(issues.messages.filter(message => message.severity === 1).map(message => message.code));
    console.log(`${asset.file}: ${issues.numWarnings} warnings (${[...codes].join(', ')})`);
  }
}

const lodGroups = [
  ...manifest.train.liveries.flatMap(livery => [livery.cab, livery.middle]),
  ...manifest.stations.map(station => station.levels),
  ...manifest.library.filter(item => item.license !== 'CC0-1.0').map(item => item.levels),
  manifest.trackModule.levels,
];
for (const group of lodGroups) {
  for (const [index, level] of group.entries()) {
    const asset = files.get(level.file);
    assert.equal(level.lod, index, level.file);
    assert.equal(asset.lod, level.lod, level.file);
    assert.equal(asset.triangles, level.triangles, level.file);
    if (index > 0) assert(level.triangles < group[index - 1].triangles, level.file);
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
const schedule = await readJson(manifest.schedule.file);
assert.equal(manifest.schedule.scheduleSourceClass, 'synthetic');
assert.equal(schedule.scheduleSourceClass, manifest.schedule.scheduleSourceClass);
assert.equal(schedule.label, 'Jadwal simulasi (sintetis)');
assert.equal(schedule.label, manifest.schedule.label);
assert.deepEqual(schedule, buildSchedule(graph.routes));
assert.deepEqual(schedule.calendar, { timeZone: 'Asia/Jakarta', daysOfWeek: [1, 2, 3, 4, 5, 6, 7] });
assert.equal(new Set(schedule.trips.map(trip => trip.id)).size, schedule.trips.length);
for (const [index, route] of graph.routes.entries()) {
  const trips = schedule.trips.filter(trip => trip.routeId === route.id);
  const expectedStops = route.stops.map(stop => stop.stationId);
  if (index === 1) expectedStops.reverse();
  assert.equal(trips[0].stops[0].departure, schedule.firstDeparture);
  assert.equal(trips.at(-1).stops[0].departure, schedule.lastDeparture);
  for (const [tripIndex, trip] of trips.entries()) {
    assert.match(trip.id, /^SIM-DCBG-\d{3}$/);
    assert.deepEqual(trip.stops.map(stop => stop.stationId), expectedStops);
    assert.equal(trip.stops[0].arrival, null);
    assert.equal(trip.stops.at(-1).departure, null);
    if (tripIndex > 0) {
      const previous = trips[tripIndex - 1];
      assert.equal(trip.stops[0].departure - previous.stops[0].departure, schedule.intervalSeconds);
      assert(trip.stops[0].departure > previous.stops.at(-1).arrival, trip.id);
    }
    for (const [stopIndex, stop] of trip.stops.entries()) {
      if (stopIndex > 0) assert(stop.arrival > trip.stops[stopIndex - 1].departure, trip.id);
      if (stop.arrival !== null && stop.departure !== null) {
        assert.equal(stop.departure - stop.arrival, schedule.dwellSeconds);
      }
    }
  }
}
const geojson = await readJson('corridor.geojson');
assert.equal(geojson.features.filter(feature => feature.properties.role === 'mapped-platform').length, 10);
assert.equal(geojson.attribution, graph.attribution);
const stopEvidence = await readJson(manifest.stopEvidence);
assert.equal(hash(await read(stopEvidence.sourceMaster)), stopEvidence.sourceSha256);
assert.equal(stopEvidence.stations.length, graph.stations.length);
assert.equal(stopEvidence.stations.flatMap(station => station.platforms).length, 10);
const mappedStops = new Set();
for (const [i, station] of stopEvidence.stations.entries()) {
  assert.equal(station.id, graph.stations[i].id);
  assert.equal(station.tracks.length, graph.routes.length);
  for (const [j, item] of station.tracks.entries()) {
    const route = graph.routes[j];
    assert.equal(item.trackId, route.id);
    assert.equal(item.simulationMarkerId, route.stops[i].nodeId);
    assert(item.mappedStop.distanceFromRailCentrelineMeters < .1);
    assert(Number.isFinite(item.mappedStop.distanceAlongRailFromSimulationMarkerMeters));
    assert(item.mappedStop.relations.length > 0);
    assert.equal(item.platformHeightAboveRailhead.status, 'unverified');
    assert.equal(item.platformHeightAboveRailhead.meters, null);
    assert.equal(item.operationalStop.chainageMeters, null);
    mappedStops.add(item.mappedStop.osmNodeId);
  }
}
assert.equal(mappedStops.size, 6);

const trackProfile = await readJson(manifest.trackModule.metadata);
const track = documents.get(manifest.trackModule.levels[0].file);
const railNode = track.nodes.find(node => node.name === 'Rails');
const ballastNode = track.nodes.find(node => node.name === 'Ballast');
const railBounds = track.accessors[track.meshes[railNode.mesh].primitives[0].attributes.POSITION];
const ballastBounds = track.accessors[track.meshes[ballastNode.mesh].primitives[0].attributes.POSITION];
assert(Math.abs(railBounds.max[0] * 2 - (trackProfile.gaugeMeters + 2 * trackProfile.railWidthMeters)) < .001);
assert(Math.abs(ballastBounds.max[0] * 2 - trackProfile.ballastBaseWidthMeters) < .001);
assert.equal(railBounds.max[1], 0);

const routes = graph.routes.map(route => ({ ...route, points: route.samples.map(sample => nodes.get(sample.nodeId).position) }));
const cab = await readJson(manifest.train.cabMetadata);
const middle = await readJson(manifest.train.middleMetadata);
const consistGaps = [];
for (const [index, station] of manifest.stations.entries()) {
  const placement = stationPlacement(routes, index);
  const metadata = await readJson(station.metadata);
  for (const [trackIndex, marker] of placement.trackCenters.entries()) {
    consistGaps.push(...validateConsist(metadata, trackIndex, marker, manifest.train.exampleConsist, { cab, middle }));
  }
  for (const level of station.levels) {
    const model = documents.get(level.file);
    const bytes = await read(level.file);
    const bin = 28 + bytes.readUInt32LE(12);
    const decks = model.nodes.filter(node => node.name.startsWith('Platform_')).map(node => {
      const primitive = model.meshes[node.mesh].primitives.find(item => model.materials[item.material].name === 'concrete');
      const accessor = model.accessors[primitive.attributes.POSITION];
      const first = bin + model.bufferViews[accessor.bufferView].byteOffset;
      return Array.from({ length: accessor.count }, (_, i) => node.translation.map((offset, axis) =>
        bytes.readFloatLE(first + (i * 3 + axis) * 4) + offset));
    });
    assert.equal(decks.length, 2, level.file);
    for (const [trackIndex, [x, , z]] of placement.trackCenters.entries()) {
      const side = metadata.boardingSides[trackIndex];
      assert(Math.abs(x - metadata.trackCenterOffsetsX[trackIndex]) < .001, level.file);
      for (const edge of metadata.platformEdges) {
        const edgeX = sampleProfile(edge.profile, z);
        const otherX = edgeX + edge.side * edge.width;
        assert(x + 1.455 <= Math.min(edgeX, otherX) || x - 1.455 >= Math.max(edgeX, otherX), level.file);
      }
      const edge = metadata.platformEdges[trackIndex];
      for (const [depth, inner] of edge.profile) {
        for (const offset of [0, edge.side * edge.width]) {
          assert(decks[trackIndex].some(([vx, vy, vz]) =>
            Math.abs(vx - inner - offset) < .001 && Math.abs(vz - depth) < .001 &&
            Math.abs(vy - metadata.platformHeightMeters) < .001), level.file);
        }
      }
      for (const door of cab.doors.filter(door => Math.sign(door.position[0]) === side)) {
        for (const end of [-.5, 0, .5]) {
          const doorZ = z + door.position[2] + end * door.clearWidthMeters;
          const gap = (sampleProfile(edge.profile, doorZ) - (x + door.position[0])) * side;
          assert(gap >= .16 && gap <= .28, `${level.file} track ${trackIndex + 1} gap ${gap}`);
          assert(doorZ >= edge.profile[0][0] && doorZ <= edge.profile.at(-1)[0], level.file);
        }
      }
    }
  }
}

assert.equal(new Set(manifest.library.map(item => item.id)).size, manifest.library.length);
assert.deepEqual([...new Set(manifest.library.flatMap(item => item.routes ?? []))].sort(),
  ['Bogor', 'Cikarang', 'Rangkasbitung', 'Tangerang', 'Tanjung Priok']);
for (const asset of manifest.library) {
  assert(tracked.includes(asset.metadata), asset.id);
  assert(asset.levels.every(level => documents.has(level.file)), asset.id);
}
const cc0Models = manifest.library.filter(item => item.license === 'CC0-1.0');
const cc0Source = await readJson('../../source-art/depok-bojonggede/third-party/sources.json');
assert.deepEqual(cc0Models.map(item => item.id), cc0Source.assets.map(item => item.id));
for (const asset of cc0Models) {
  assert(asset.levels.every(level => manifest.files.some(file => file.file === level.file && file.license === asset.license)), asset.id);
}
for (const id of ['cc0-crossing-gate', 'cc0-crossing-barrier']) {
  const asset = cc0Models.find(model => model.id === id);
  const gltf = documents.get(asset.levels[0].file);
  assert.equal(gltf.nodes.filter(node => node.name === 'barrier_arm').length, 1, id);
}
for (const [file, channels] of [['road-level-crossing-lod0.glb', 2], ['road-level-crossing-narrow-lod0.glb', 2], ['npc-walking-lod0.glb', 4]]) {
  const [animation] = documents.get(file).animations;
  assert.equal(animation.channels.length, channels, file);
  assert(animation.channels.every(channel => channel.target.path === 'rotation'), file);
}
const catalogue = await readJson(manifest.stationCatalogue);
assert.equal(hash(await read(catalogue.snapshot)), catalogue.sourceSha256);
assert.equal(catalogue.lines.length, 5);
const stationAssets = new Set([
  ...manifest.stations.map(item => `station-${item.id}`), ...manifest.library.filter(item => item.routes).map(item => item.id),
]);
for (const line of catalogue.lines) {
  assert(line.relations.length > 0, line.name);
  assert.equal(new Set(line.stations.map(item => item.id)).size, line.stations.length, line.name);
  assert(line.stations.every(item => stationAssets.has(item.asset)), line.name);
}
assert.deepEqual(new Set(catalogue.lines.flatMap(line => line.stations.map(item => item.asset))), stationAssets);
const subtitles = await readJson(manifest.announcements.subtitles);
assert.equal(subtitles.locale, manifest.announcements.locale);
const stationIds = [...manifest.stations.map(station => station.id), ...manifest.library
  .filter(item => item.routes).map(item => item.id.slice('station-'.length))];
assert.deepEqual(Object.keys(subtitles.stations).sort(), stationIds.sort());
for (const cues of Object.values(subtitles.stations)) {
  assert.deepEqual(Object.keys(cues).sort(), ['arriving', 'next', 'terminating']);
  assert(Object.values(cues).every(text => text.endsWith('.') && !text.includes('{station}')));
}
const announcementAssets = new Map(manifest.files.filter(item => item.category === 'audio-announcement').map(item => [item.file, item]));
assert.equal(announcementAssets.size, stationIds.length * 3);
const speechArchive = announcementAssets.values().next().value.sourceMaster;
assert.equal(hash(await read(speechArchive)), manifest.announcements.sourceSha256);
assert.deepEqual(Object.keys(manifest.announcements.files).sort(), stationIds);
for (const [station, files] of Object.entries(manifest.announcements.files)) {
  assert.deepEqual(Object.keys(files).sort(), Object.keys(subtitles.stations[station]).sort());
  for (const [cue, file] of Object.entries(files)) {
    const asset = announcementAssets.get(file);
    assert.equal(asset.station, station, file);
    assert.equal(asset.cue, cue, file);
    assert.equal(asset.sourceMaster, speechArchive, file);
    assert(asset.format.frames / asset.format.sampleRate > 1, file);
  }
}
console.log(`${modelCount} GLB, ${graph.routes.length} routes, ${graph.edges.length} connected segments, ${tracked.length} file checksums verified`);
console.log('Track profile, station door clearance at both LODs and V1 catalogue verified');
console.log(`Eight-car consist: ${consistGaps.length} samples, lateral gaps ${Math.min(...consistGaps).toFixed(3)}–${Math.max(...consistGaps).toFixed(3)} m`);
assert.deepEqual(manifest.audio.map(clip => clip.id).sort(), ['door-close', 'door-open', 'station-passby', 'traction-acceleration', 'ui-click']);
assert(manifest.audio.every(clip => manifest.files.some(file => file.file === clip.file && file.category === 'audio-effect')));
console.log(`${manifest.audio.length} PCM WAV sound effects and source licences verified`);
console.log(`${announcementAssets.size} Indonesian announcement WAV files verified for ${stationIds.length} stations`);
console.log(`${cc0Models.length} CC0 model variants checked against their unmodified source files`);
if (validator) console.log(`Khronos glTF Validator: 0 errors, ${warnings} warnings`);
