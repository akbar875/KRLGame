import { box, makePart, station, stations as corridorStations } from './models.mjs';
import osmMembers from './osm-v1-station-members.json' with { type: 'json' };

const aliases = { Bojonggede: 'Bojong Gede', Parungpanjang: 'Parung Panjang', 'Tanjung Priuk': 'Tanjung Priok' };
const slug = name => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const corridorIds = new Set(corridorStations.map(station => station.id));
const routeNames = ['Bogor', 'Cikarang', 'Rangkasbitung', 'Tangerang', 'Tanjung Priok'];
export const stationInventory = routeNames.map(name => ({
  name,
  relations: osmMembers.routes[name].map(({ id, version }) => ({ id, version })),
  stations: [...new Set(osmMembers.routes[name].flatMap(relation =>
    relation.members.map(({ name }) => aliases[name] ?? name)))].sort((a, b) => a.localeCompare(b, 'id'))
    .map(label => ({ id: slug(label), label, asset: `station-${slug(label)}` })),
}));

export const stationSource = {
  snapshot: '../../source-art/depok-bojonggede/osm-v1-station-members.json',
  provenance: osmMembers.source,
  attribution: osmMembers.attribution,
  license: osmMembers.license,
  licenseUrl: osmMembers.licenseUrl,
};

const landmarkStyle = {
  'Jakarta Kota': [98, -12, 'ivory'],
  Manggarai: [112, 16, 'roof'],
  'Tanah Abang': [94, 32, 'brick'],
  'Tanjung Priok': [72, -32, 'ivory'],
  Bogor: [88, -26, 'teal'],
  Cikarang: [80, 24, 'roof'],
};

const templates = [[50, 24, 'teal'], [58, -28, 'roof'], [66, 30, 'brick'], [54, -18, 'ivory']];
const uniqueStations = new Map(stationInventory.flatMap(route => route.stations.map(item => [item.id, item])));
export const landmarks = [...uniqueStations.values()].filter(({ id }) => !corridorIds.has(id)).map(({ id, label, asset }) => {
  const seed = [...id].reduce((total, letter) => total + letter.charCodeAt(0), 0);
  const [canopyLength, entranceZ, trim] = landmarkStyle[label] ?? templates[seed % templates.length];
  return { id: asset, label, category: 'station', lods: [0, 1],
    routes: stationInventory.filter(route => route.stations.some(item => item.id === id)).map(route => route.name),
    make: lod => station({ id, label, canopyLength, entranceZ, trim }, lod) };
});

function depot({ width = 22, length = 44, trim = 'brick' } = {}) {
  const structure = makePart('MaintenanceHall');
  box(structure, 'concrete', 0, -.15, 0, width, .3, length);
  box(structure, 'roof', 0, 6, 0, width, .32, length);
  box(structure, trim, 0, 2.75, -.5 * length + .2, width, 5.5, .4);
  for (const side of [-1, 1]) {
    const x = side * (width / 2 - .2);
    box(structure, trim, x, 2, 0, .4, 4, length);
    box(structure, 'glass', x, 4.75, 0, .28, 1.5, length - 1);
  }
  for (const x of [-.45, -.16, .16, .45]) {
    for (const z of [-.47, 0, .47]) box(structure, 'steel', x * width, 2.9, z * length, .28, 5.8, .28);
  }
  return [structure];
}

function road(crossing, narrow = false) {
  const street = makePart('Street');
  const roadWidth = narrow ? 4.6 : 7;
  box(street, 'asphalt', 0, -.11, 0, roadWidth, .18, 14);
  for (const side of [-1, 1]) box(street, 'concrete', side * (roadWidth / 2 + .6), .02, 0, 1.2, .18, 14);
  for (const z of [-5, -2.5, 0, 2.5, 5]) box(street, 'ivory', 0, -.015, z, .1, .01, .9);
  if (!crossing) return [street];
  const parts = [street];
  for (const side of [-1, 1]) {
    const hinge = side * (roadWidth / 2 + .10);
    const post = makePart(`WarningPost_${side}`, [hinge, 0, side * 3.5]);
    box(post, 'brick', 0, .55, 0, .5, 1.1, .45);
    box(post, 'steel', 0, 1.58, 0, .15, 1.1, .15);
    for (const x of [-.19, .19]) box(post, 'red', x, 2.1, .1, .26, .22, .1);
    const arm = makePart(`BarrierArm_${side}`, [hinge, .95, side * 3.5]);
    for (let i = 0; i < (narrow ? 5 : 7); i++) box(arm, i % 2 ? 'ivory' : 'brick',
      -side * (.25 + i * .5), 0, 0, .5, .14, .13);
    arm.extras = { rotationAxis: [0, 0, -side], raisedRadians: Math.PI / 2 };
    const axis = arm.extras.rotationAxis;
    arm.rotationClips = [
      { name: 'Buka dan tutup palang', times: [0, 1.5, 2.5, 4], axis, angles: [0, Math.PI / 2, Math.PI / 2, 0] },
    ];
    parts.push(post, arm);
  }
  return parts;
}

function storefront() {
  const building = makePart('Shopfront');
  box(building, 'brick', 0, 1.6, 0, 5.4, 3.2, 6);
  box(building, 'roof', 0, 3.25, 0, 5.8, .21, 6.4);
  box(building, 'glass', 0, 1.23, 3.02, 3.7, 2.4, .08);
  box(building, 'teal', 0, 2.78, 3.38, 5.4, .16, 1.2);
  for (const x of [-1.75, 0, 1.75]) box(building, 'dark', x, 1.26, 3.09, .09, 2.45, .12);
  return [building];
}

function railwayStructure(type) {
  const part = makePart(type);
  if (type === 'Viaduct') {
    box(part, 'concrete', 0, -.75, 0, 4.6, .55, 12);
    for (const z of [-4, 4]) {
      box(part, 'concrete', 0, -3.35, z, .95, 5, .95);
      box(part, 'concrete', 0, -1.25, z, 3.3, .5, 1.1);
    }
    for (const x of [-2.2, 2.2]) box(part, 'roof', x, -.2, 0, .16, .56, 12);
  } else if (type === 'OverheadMast') {
    box(part, 'concrete', 2.3, .16, 0, .68, .32, .68);
    box(part, 'steel', 2.3, 3.3, 0, .20, 6.3, .22);
    box(part, 'roof', 1.25, 5.76, 0, 2.45, .16, .16);
    box(part, 'dark', 0, 5.54, 0, .13, .36, .11);
  } else {
    box(part, 'roof', 0, .36, .38, 1.8, .72, 1.0);
    box(part, 'brick', 0, .72, -.17, 1.46, .24, .18);
    for (const x of [-.47, .47]) box(part, 'ivory', x, .725, -.27, .17, .13, .025);
  }
  return [part];
}

function stationAccess() {
  const part = makePart('StairModule');
  for (let step = 0; step < 11; step++) {
    const height = .1 * (step + 1);
    box(part, 'concrete', 0, height / 2, step * .29, 2.05, height, .29);
    box(part, 'tactile', 0, height + .008, step * .29 - .1, 1.92, .016, .055);
    for (const x of [-.96, .96]) box(part, 'steel', x, height + .42, step * .29, .06, .84, .06);
  }
  return [part];
}

function residential(tower) {
  const part = makePart(tower ? 'OfficeTower' : 'House');
  const storeys = tower ? 6 : 1;
  const width = tower ? 9 : 5.6;
  const height = storeys * 2.7;
  box(part, 'ivory', 0, height / 2, 0, width, height, 6);
  for (let floor = 0; floor < storeys; floor++) {
    for (const x of [-width * .30, 0, width * .30]) {
      box(part, 'glass', x, 1.45 + floor * 2.7, 3.025, width * .19, 1.22, .055);
    }
  }
  const roof = makePart('Roofline');
  roof.prisms = [{ material: tower ? 'roof' : 'brick', length: 6.45,
    section: [[-width / 2 - .22, height], [width / 2 + .22, height], [0, height + (tower ? .28 : 1.35)]] }];
  return [part, roof];
}

function roadside(type) {
  const part = makePart(type);
  if (type === 'TropicalTree') {
    box(part, 'brick', 0, 1.45, 0, .32, 2.9, .30);
    for (const [x, y, z, w] of [[0, 2.9, 0, 1.7], [-.65, 2.65, .3, 1.3], [.6, 2.75, -.3, 1.2], [0, 3.55, .12, 1.45]]) {
      box(part, 'leaf', x, y, z, w, .86, w);
    }
  } else {
    box(part, 'roof', 0, 1.85, 0, .12, 3.7, .12);
    box(part, 'roof', .41, 3.58, 0, .94, .12, .14);
    box(part, 'light', .83, 3.49, 0, .28, .08, .21);
  }
  return [part];
}

function vehicle(width, length, height, paint, wheels) {
  const body = makePart('Body');
  box(body, paint, 0, .58, 0, width, .57, length);
  box(body, 'glass', 0, .70 + height / 2, -.13, width * .86, height, length * .61);
  box(body, paint, 0, height + .73, -.13, width * .95, .12, length * .65);
  for (const x of [-width * .34, width * .34]) {
    box(body, 'light', x, .62, length / 2, .22, .13, .06);
    box(body, 'red', x, .62, -length / 2, .22, .13, .06);
  }
  return [body, ...wheels.map(([x, z], index) => wheel(index, x, z, .29, .17))];
}

function wheel(index, x, z, radius, width) {
  const part = makePart(`Wheel_${index}`, [x, radius, z]);
  part.cylinders = [{ material: 'dark', center: [0, 0, 0], radius, width, segments: 12 }];
  return part;
}

function scooter() {
  const body = makePart('Body');
  box(body, 'dark', 0, .34, .15, .40, .10, .56);
  box(body, 'teal', 0, .27, .12, .35, .08, .62);
  box(body, 'dark', 0, .57, -.38, .34, .13, .63);
  box(body, 'red', 0, .51, -.77, .22, .075, .04);
  const rear = makePart('RearFairing', [0, 0, -.42]);
  rear.prisms = [{ material: 'teal', length: .67,
    section: [[-.13, .25], [.13, .25], [.21, .45], [.16, .535], [-.16, .535], [-.21, .45]] }];
  const front = makePart('FrontFairing', [0, 0, .45]);
  front.prisms = [{ material: 'teal', length: .20,
    section: [[-.10, .32], [.10, .32], [.20, .65], [.16, .83], [-.16, .83], [-.20, .65]] }];
  box(front, 'light', 0, .75, .12, .22, .095, .05);
  box(front, 'steel', 0, .91, -.045, .045, .24, .06);
  box(front, 'steel', 0, 1.02, -.045, .51, .045, .06);
  for (const side of [-1, 1]) {
    box(front, 'dark', side * .257, 1.02, -.065, .12, .06, .09);
    box(front, 'steel', side * .087, .35, .21, .04, .29, .07);
  }
  box(front, 'teal', 0, .477, .24, .19, .055, .33);
  return [body, rear, front, wheel(0, 0, -.63, .23, .115), wheel(1, 0, .67, .23, .115)];
}

function passenger(pose, outfit) {
  const seated = pose === 'seated';
  const torsoY = seated ? .73 : 1.22;
  const torso = makePart('Torso', [0, torsoY, 0]);
  box(torso, outfit, 0, 0, 0, .34, .44, .19);
  const head = makePart('Head', [0, torsoY + .38, 0]);
  box(head, 'skin', 0, 0, 0, .20, .24, .20);
  box(head, 'dark', 0, .11, -.014, .21, .06, .21);
  const limbs = [];
  for (const side of [-1, 1]) {
    const arm = makePart(`Arm_${side}`, [side * .215, torsoY + .12, 0]);
    box(arm, outfit, 0, -.13, 0, .085, .32, .09);
    box(arm, 'skin', 0, -.30, 0, .075, .09, .08);
    const leg = makePart(`Leg_${side}`, [side * .09, seated ? .49 : 1, 0]);
    if (pose === 'walking') {
      const times = [0, .3, .6, .9, 1.2];
      const axis = [1, 0, 0];
      arm.rotationClips = [{ name: 'Jalan', times, axis, angles: [0, .30 * side, 0, -.30 * side, 0] }];
      leg.rotationClips = [{ name: 'Jalan', times, axis, angles: [0, -.38 * side, 0, .38 * side, 0] }];
    }
    if (seated) {
      box(leg, 'roof', 0, 0, .15, .13, .14, .38);
      box(leg, 'roof', 0, -.21, .30, .115, .45, .12);
    } else {
      box(leg, 'roof', 0, -.46, 0, .13, .86, .14);
    }
    box(leg, 'dark', 0, seated ? -.455 : -.955, seated ? .34 : .05, .13, .09, .23);
    limbs.push(arm, leg);
  }
  return [torso, head, ...limbs];
}

const roadWheels = (x, z) => [-x, x].flatMap(side => [-z, z].map(axle => [side, axle]));
const model = (id, label, category, makeParts) => ({
  id, label, category, lods: [0],
  make: () => ({ parts: makeParts(), metadata: { id, label, category, accuracyClass: 'original-synthetic' } }),
});

export const sharedModels = [
  model('depot-maintenance', 'Dipo perawatan', 'station', depot),
  model('depot-layover', 'Dipo persiapan ringan', 'station', () => depot({ width: 14, length: 28, trim: 'teal' })),
  model('station-access-stairs', 'Tangga akses peron', 'station', stationAccess),
  model('rail-viaduct', 'Modul viaduk rel', 'rail', () => railwayStructure('Viaduct')),
  model('rail-overhead-mast', 'Tiang listrik dekoratif', 'rail', () => railwayStructure('OverheadMast')),
  model('rail-end-buffer', 'Buffer rel', 'rail', () => railwayStructure('EndBuffer')),
  model('road-two-lane', 'Jalan dua lajur', 'road', () => road(false)),
  model('road-level-crossing', 'Perlintasan sebidang', 'crossing', () => road(true)),
  model('road-level-crossing-narrow', 'Perlintasan jalan lingkungan', 'crossing', () => road(true, true)),
  model('city-shopfront', 'Ruko', 'scenery', storefront),
  model('city-house', 'Rumah atap pelana', 'scenery', () => residential(false)),
  model('city-office', 'Gedung kantor', 'scenery', () => residential(true)),
  model('city-tree', 'Pohon peneduh', 'scenery', () => roadside('TropicalTree')),
  model('city-lamp', 'Lampu tepi jalan', 'scenery', () => roadside('StreetLamp')),
  model('vehicle-hatchback', 'Mobil hatchback', 'vehicle', () => vehicle(1.72, 3.7, .62, 'teal', roadWheels(.78, 1.17))),
  model('vehicle-sedan', 'Mobil sedan', 'vehicle', () => vehicle(1.8, 4.42, .58, 'steel', roadWheels(.82, 1.42))),
  model('vehicle-mpv', 'Mobil MPV', 'vehicle', () => vehicle(1.81, 4.25, .83, 'roof', roadWheels(.82, 1.32))),
  model('vehicle-van', 'Van', 'vehicle', () => vehicle(1.87, 4.45, .96, 'brick', roadWheels(.84, 1.39))),
  model('vehicle-bus', 'Bus', 'vehicle', () => vehicle(2.45, 8.1, 1.58, 'ivory', roadWheels(1.13, 2.6))),
  model('vehicle-scooter', 'Skuter', 'vehicle', scooter),
  model('npc-standing', 'Penumpang berdiri', 'npc', () => passenger('standing', 'brick')),
  model('npc-seated', 'Penumpang duduk', 'npc', () => passenger('seated', 'teal')),
  model('npc-waiting', 'Penumpang menunggu', 'npc', () => passenger('standing', 'ivory')),
  model('npc-driver', 'Pengemudi kendaraan', 'npc', () => passenger('seated', 'dark')),
  model('npc-walking', 'Penumpang berjalan', 'npc', () => passenger('walking', 'teal')),
];
