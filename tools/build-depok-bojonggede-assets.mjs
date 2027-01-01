import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { platformLength, station, stations, train } from '../source-art/depok-bojonggede/models.mjs';
import { straightTrack } from '../source-art/depok-bojonggede/track.mjs';
import { landmarks, sharedModels, stationInventory, stationSource } from '../source-art/depok-bojonggede/v1-library.mjs';
import { sampleProfile, stationPlacement } from '../viewer/public/station-frame.js';
import { buildCorridor } from './build-krl-corridor.mjs';
import { buildSchedule } from './build-krl-schedule.mjs';
import { buildStopEvidence } from './build-stop-evidence.mjs';
import { announcementSubtitles, announcementTemplate } from './krl-announcement-subtitles.mjs';
import { inspectPcmWave } from './read-pcm-wave.mjs';
import { encodeGlb } from './write-glb.mjs';
import { countTriangles, readGlb } from './read-glb.mjs';

const output = new URL('../runtime-assets/depok-bojonggede/', import.meta.url);
const source = new URL('../source-art/depok-bojonggede/', import.meta.url);
const entries = [];
const original = 'Original Lintas KRL, produced for this workspace';
const currentStatus = 'PREPRODUCTION';
const sha256 = bytes => createHash('sha256').update(bytes).digest('hex');
const json = data => JSON.stringify(data, null, 2) + '\n';
const audioRoot = new URL('audio/', source);
const audioSourceMaster = '../../source-art/depok-bojonggede/audio/';
const speechArchive = 'announcements.id-ID.json.gz';
const speechNotice = 'espeak-announcements-notice.txt';
const cc0Root = new URL('third-party/', source);
const cc0Master = '../../source-art/depok-bojonggede/third-party/';
const cc0 = JSON.parse(await readFile(new URL('sources.json', cc0Root), 'utf8'));
const cc0Files = new Map();
for (const item of cc0.assets) {
  for (const level of item.files) {
    const bytes = await readFile(new URL(level.file, cc0Root));
    if (sha256(bytes) !== level.sha256) throw Error(`CC0 source checksum mismatch for ${level.file}`);
    const gltf = readGlb(bytes);
    if ([...gltf.buffers, ...(gltf.images ?? [])].some(resource => resource.uri)) {
      throw Error(`Expected self-contained GLB for ${level.file}`);
    }
    cc0Files.set(level.file, { bytes, triangles: countTriangles(gltf) });
  }
}
const subtitles = await announcementSubtitles(source);
const { locale } = subtitles;
const speechBytes = await readFile(new URL(speechArchive, audioRoot));
const speech = JSON.parse(gunzipSync(speechBytes));
if (speech.locale !== locale || speech.subtitlesSha256 !== sha256(json(subtitles))) {
  throw Error('Speech master must be regenerated for the current Indonesian subtitles');
}

async function emit(file, data, attributes) {
  const bytes = Buffer.isBuffer(data) ? data : Buffer.from(json(data));
  await writeFile(new URL(file, output), bytes);
  entries.push({ file, bytes: bytes.length, sha256: sha256(bytes), status: currentStatus, ...attributes });
}

async function modelGroup(base, makeModel, lods, {
  sourceMaster = '../../source-art/depok-bojonggede/models.mjs', dataUsed,
} = {}) {
  const levels = [];
  const credit = { provenance: original, sourceMaster, ...(dataUsed && { dataUsed }) };
  for (const lod of lods) {
    const { parts, metadata } = makeModel(lod);
    const { buffer, triangles } = encodeGlb(parts);
    const file = `${base}-lod${lod}.glb`;
    levels.push({ file, triangles, lod });
    await emit(file, buffer, { category: 'model', lod, triangles, ...credit });
    if (lod === 0) await emit(`${base}.json`, metadata, { category: 'model-metadata', ...credit });
  }
  return levels;
}

const sourceBytes = await readFile(new URL('osm-overpass.json', source));
const snapshot = JSON.parse(sourceBytes);
const { runtime, geojson } = buildCorridor(snapshot);
const osm = { provenance: 'OpenStreetMap via Overpass API', attribution: runtime.attribution, license: runtime.license, licenseUrl: runtime.licenseUrl };
const fitted = { dataUsed: { ...osm, purpose: 'Station alignment to track centreline and stop markers' } };
const nodes = new Map(runtime.nodes.map(node => [node.id, node.position]));
const routes = runtime.routes.map(route => ({ ...route, points: route.samples.map(sample => nodes.get(sample.nodeId)) }));
const ways = new Map(snapshot.elements.filter(item => item.type === 'way').map(way => [way.id, way]));
const metresPerDegree = 6371008.8 * Math.PI / 180;
const eastScale = metresPerDegree * Math.cos(runtime.reference.lat * Math.PI / 180);
await mkdir(output, { recursive: true });
const cab = await modelGroup('krl-cab-car', lod => train(true, lod), [0, 1, 2, 3]);
const middle = await modelGroup('krl-middle-car', lod => train(false, lod), [0, 1, 2, 3]);
const stationAssets = [];
for (const [index, config] of stations.entries()) {
  const placement = stationPlacement(routes, index);
  const centers = placement.trackCenters.map(([x]) => x);
  const profiles = routes.map(route => {
    const stop = runtime.stations[index].stops.find(item => item.id === route.stops[index].nodeId);
    const reference = runtime.reference;
    const samples = ways.get(stop.osmWayId).geometry.map(({ lon, lat }) => {
      const [x, , z] = placement.local([(lon - reference.lon) * eastScale, 0, (reference.lat - lat) * metresPerDegree]);
      return [z, x];
    });
    if (samples[0][0] > samples.at(-1)[0]) samples.reverse();
    const limit = platformLength / 2;
    if (samples[0][0] > -limit || samples.at(-1)[0] < limit ||
      samples.some(([z], i) => i > 0 && z <= samples[i - 1][0])) {
      throw Error(`Review platform fit at ${config.id}/${route.id}`);
    }
    return [[-limit, sampleProfile(samples, -limit)], ...samples.filter(([z]) => Math.abs(z) < limit),
      [limit, sampleProfile(samples, limit)]];
  });
  const levels = await modelGroup(`station-${config.id}`, lod => station(config, lod, centers, profiles), [0, 1], fitted);
  stationAssets.push({ id: config.id, levels, metadata: `station-${config.id}.json` });
}

const trackModule = await modelGroup('track-straight', straightTrack, [0], {
  sourceMaster: '../../source-art/depok-bojonggede/track.mjs',
});
const livery = {
  id: 'brick',
  label: 'Terakota',
  cab: await modelGroup('krl-cab-car-brick', lod => train(true, lod, 'brick'), [0, 1, 2, 3]),
  middle: await modelGroup('krl-middle-car-brick', lod => train(false, lod, 'brick'), [0, 1, 2, 3]),
};
const sagara = {
  id: 'sagara',
  label: 'Sagara · biru malam',
  cab: await modelGroup('krl-cab-car-sagara', lod => train(true, lod, 'blue', 'sagara'), [0, 1, 2, 3]),
  middle: await modelGroup('krl-middle-car-sagara', lod => train(false, lod, 'blue', 'sagara'), [0, 1, 2, 3]),
};
const library = [];
for (const { id, label, category, routes, lods, make } of [...landmarks, ...sharedModels]) {
  const levels = await modelGroup(id, make, lods, {
    sourceMaster: '../../source-art/depok-bojonggede/v1-library.mjs',
    ...(routes && { dataUsed: { ...stationSource, purpose: 'Station names and line membership' } }),
  });
  library.push({ id, label, category, ...(routes && { routes }), levels, metadata: `${id}.json` });
}
await emit(cc0.notice, await readFile(new URL(cc0.notice, cc0Root)), {
  category: 'license-notice', sourceMaster: cc0Master + cc0.notice,
});
for (const { id, label, category, files, fit, creator, version, source: reference } of cc0.assets) {
  const credit = { provenance: creator, version, source: reference, license: cc0.license,
    licenseUrl: cc0.licenseUrl, notice: cc0.notice };
  const levels = [];
  for (const { file, lod, download } of files) {
    const { bytes, triangles } = cc0Files.get(file);
    await emit(file, bytes, { category: 'model', lod, triangles, ...credit,
      originalDownload: download, sourceMaster: cc0Master + file });
    levels.push({ file, lod, triangles });
  }
  const metadata = `${id}.json`;
  await emit(metadata, { id, label, category, fit, ...credit }, {
    category: 'model-metadata', ...credit, sourceMaster: cc0Master + 'sources.json',
  });
  library.push({ id, label, category, levels, metadata, fit, ...credit });
}
await emit('track-graph.json', runtime, { category: 'rail-graph', ...osm });
const schedule = buildSchedule(runtime.routes);
await emit('schedule.synthetic.json', schedule, {
  category: 'schedule',
  provenance: original,
  sourceMaster: '../../tools/build-krl-schedule.mjs',
  dataUsed: { ...osm, purpose: 'Synthetic travel times from route chainage' },
});
await emit('corridor.geojson', geojson, { category: 'geographic-reference', ...osm });
const stopEvidenceFile = 'stop-evidence.json';
const stopEvidenceMaster = 'osm-stop-evidence.json';
const stopEvidenceBytes = await readFile(new URL(stopEvidenceMaster, source));
const stopEvidence = JSON.parse(stopEvidenceBytes);
const stopEvidenceCredit = {
  provenance: stopEvidence.source, attribution: stopEvidence.attribution,
  license: stopEvidence.license, licenseUrl: stopEvidence.licenseUrl,
  sourceMaster: `../../source-art/depok-bojonggede/${stopEvidenceMaster}`,
  sourceSha256: sha256(stopEvidenceBytes),
};
await emit(stopEvidenceFile, {
  ...buildStopEvidence(runtime, snapshot, stopEvidence), ...stopEvidenceCredit, retrieved: stopEvidence.retrieved,
}, { category: 'rail-stop-evidence', ...stopEvidenceCredit });
const stationCatalogue = 'v1-station-catalogue.json';
const catalogueSource = await readFile(new URL('osm-v1-station-members.json', source));
await emit(stationCatalogue, {
  accuracyClass: 'osm-membership-synthetic-prefabs', serviceStatus: 'not-verified',
  ...stationSource, sourceSha256: sha256(catalogueSource),
  lines: stationInventory,
}, { category: 'station-catalogue', ...stationSource });
await emit(announcementTemplate, subtitles, {
  category: 'subtitle', provenance: original, sourceMaster: `../../source-art/depok-bojonggede/${announcementTemplate}`,
  dataUsed: { ...stationSource, purpose: 'Station names in subtitles' },
});
const speechCredit = {
  provenance: 'Original Lintas KRL text rendered with the native Indonesian eSpeak NG 1.52.0 voice',
  source: 'https://github.com/espeak-ng/espeak-ng/releases/tag/1.52.0',
  engineLicense: 'GPL-3.0-or-later',
  publicationStatus: 'project-rights-unconfirmed',
  notice: speechNotice,
};
await emit(speechNotice, await readFile(new URL(speechNotice, audioRoot)), {
  category: 'license-notice', sourceMaster: audioSourceMaster + speechNotice,
});
const announced = {};
for (const [station, cues] of Object.entries(subtitles.stations)) {
  const files = {};
  for (const cue of Object.keys(cues)) {
    const file = `announcement-${station}-${cue}.wav`;
    const wave = Buffer.from(speech.recordings[station][cue], 'base64');
    await emit(file, wave, {
      category: 'audio-announcement', ...speechCredit, sourceMaster: audioSourceMaster + speechArchive,
      station, cue, format: inspectPcmWave(wave),
    });
    files[cue] = file;
  }
  announced[station] = files;
}
const { clips, ...audioCredit } = JSON.parse(await readFile(new URL('sources.json', audioRoot), 'utf8'));
const audio = [];
const audioNotices = new Set();
for (const { id, label, original: originalFile, master, credit } of clips) {
  const credits = { ...audioCredit, ...credit };
  const bytes = await readFile(new URL(master, audioRoot));
  const originalBytes = await readFile(new URL(originalFile, audioRoot));
  const file = `audio-${id}.wav`;
  const format = inspectPcmWave(bytes);
  await emit(file, bytes, {
    category: 'audio-effect', ...credits, sourceMaster: audioSourceMaster + master,
    originalFile: audioSourceMaster + originalFile, originalSha256: sha256(originalBytes), format,
  });
  audio.push({ id, label, file });
  audioNotices.add(credits.notice);
}
for (const notice of audioNotices) {
  await emit(notice, await readFile(new URL(notice, audioRoot)), {
    category: 'license-notice', sourceMaster: audioSourceMaster + notice,
  });
}
const fontCredit = {
  provenance: 'Inter v4.1, The Inter Project Authors',
  source: 'https://github.com/rsms/inter/tree/v4.1',
  license: 'OFL-1.1',
  licenseUrl: 'https://github.com/rsms/inter/blob/v4.1/LICENSE.txt',
  notice: 'inter-ofl.txt',
};
for (const [file, category] of [['InterVariable.woff2', 'font'], ['inter-ofl.txt', 'license-notice']]) {
  await emit(file, await readFile(new URL(`ui/${file}`, source)), {
    category, ...fontCredit, sourceMaster: `../../source-art/depok-bojonggede/ui/${file}`,
  });
}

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
    liveries: [{ id: 'teal', label: 'Modular · hijau kebiruan', cab, middle }, livery, sagara],
    families: [
      { id: 'komuter-modular', label: 'Komuter Modular', variants: ['teal', 'brick'] },
      { id: 'sagara', label: 'Sagara', variants: ['sagara'] },
    ],
    exampleConsist: { accuracyClass: 'synthetic', units: [
      { model: 'cab', count: 1, yawRadians: 0 },
      { model: 'middle', count: 6, yawRadians: 0 },
      { model: 'cab', count: 1, yawRadians: Math.PI },
    ] },
  },
  trackModule: { levels: trackModule, metadata: 'track-straight.json' },
  stationCatalogue,
  schedule: { file: 'schedule.synthetic.json', scheduleSourceClass: schedule.scheduleSourceClass, label: schedule.label },
  stopEvidence: stopEvidenceFile,
  audio,
  announcements: { subtitles: announcementTemplate, locale, sourceSha256: sha256(speechBytes), files: announced },
  stations: stationAssets,
  library,
  files: entries,
}));

console.log(`${entries.length} files plus manifest`);
for (const route of runtime.routes) {
  console.log(route.id, route.distanceMeters, route.stops.map(stop => `${stop.stationId} ${stop.chainageMeters} m`).join(' / '));
}
