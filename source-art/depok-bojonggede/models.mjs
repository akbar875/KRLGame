// Editable geometry master. Metres, Y up, train nose toward +Z.
export const palette = {
  steel: { rgb: [0.56, 0.64, 0.68], metal: 0.65 },
  dark: { rgb: [0.035, 0.06, 0.07] },
  teal: { rgb: [0.025, 0.37, 0.32] },
  ivory: { rgb: [0.78, 0.79, 0.70] },
  glass: { rgb: [0.30, 0.56, 0.61], alpha: 0.30 },
  seat: { rgb: [0.045, 0.23, 0.24] },
  light: { rgb: [0.93, 0.88, 0.66], emissive: true },
  red: { rgb: [0.61, 0.05, 0.032], emissive: true },
  concrete: { rgb: [0.47, 0.45, 0.40] },
  tactile: { rgb: [0.86, 0.60, 0.045] },
  roof: { rgb: [0.11, 0.20, 0.22] },
  brick: { rgb: [0.60, 0.25, 0.14] },
  ballast: { rgb: [0.22, 0.20, 0.18] },
  asphalt: { rgb: [0.12, 0.13, 0.14] },
  skin: { rgb: [0.48, 0.30, 0.20] },
  leaf: { rgb: [0.14, 0.28, 0.13] },
  blue: { rgb: [0.06, 0.22, 0.46] },
  signalGold: { rgb: [0.82, 0.48, 0.09] },
};

export const makePart = (name, position = [0, 0, 0]) => ({ name, position, boxes: [] });
export const box = (part, material, x, y, z, w, h, l) => {
  part.boxes.push({ material, center: [x, y, z], size: [w, h, l] });
};

export function train(cab, lod, livery = 'teal', family = 'komuter-modular') {
  const shell = makePart('Exterior');
  const under = makePart('Undercarriage');
  const saloon = makePart('PassengerInterior');
  const cabin = makePart('DriverCab');
  const parts = [shell, under, saloon];
  const doors = [];
  const seatSlots = [];
  const standingSlots = [];
  const bays = [[-9.55, -7.0], [-5.0, -3.0], [-1.0, 1.0], [3.0, 5.0], [7.0, cab ? 7.55 : 9.55]];
  const doorCenters = [-6, -2, 2, 6];
  const sagara = family === 'sagara';

  box(shell, 'steel', 0, 1.04, 0, 2.82, 0.22, 19.6);
  box(shell, 'steel', 0, 3.57, 0, 2.82, 0.30, 19.6);
  box(shell, 'steel', 0, 3.78, 0, 2.42, 0.16, 19.6);
  for (const end of cab ? [-1] : [-1, 1]) {
    box(shell, 'steel', 0, 2.25, end * 9.73, 2.78, 2.52, 0.12);
    box(shell, 'dark', 0, 2.23, end * 9.83, 1.32, 2.18, 0.20);
    box(shell, 'glass', 0, 2.51, end * 9.94, 0.64, 0.79, 0.04);
  }
  if (cab) {
    box(shell, 'steel', 0, 1.55, 9.75, 2.78, 1.1, 0.12);
    box(shell, 'teal', 0, 1.90, 9.827, 2.78, sagara ? .54 : .32, 0.03);
    box(shell, 'steel', 0, 3.30, 9.75, 2.78, 0.44, 0.12);
    if (sagara) {
      box(shell, 'dark', 0, 2.60, 9.77, .13, 1.04, .10);
      for (const x of [-.66, .66]) box(shell, 'glass', x, 2.60, 9.75, 1.20, .94, .07);
      box(shell, 'signalGold', 0, 1.58, 9.846, 2.56, .10, .04);
    } else {
      box(shell, 'glass', 0, 2.52, 9.76, 2.52, 1.13, 0.07);
    }
  }
  for (const side of [-1, 1]) {
    const sideName = side === -1 ? 'right' : 'left';
    if (cab) {
      box(shell, 'steel', side * 1.35, 2.53, 9.70, 0.13, 1.14, 0.18);
      box(shell, 'light', side * 1.03, 1.47, 9.83, 0.25, 0.13, 0.05);
      box(shell, 'red', side * 1.18, 1.32, 9.83, 0.11, 0.09, 0.05);
      box(shell, 'teal', side * 1.41, 1.65, 8.62, 0.07, 1.0, 2.18);
      box(shell, 'glass', side * 1.41, 2.57, 8.62, 0.055, 0.84, 2.15);
      box(shell, 'steel', side * 1.42, 3.16, 8.62, 0.09, 0.37, 2.20);
    }
    for (const [start, end] of bays) {
      const span = end - start;
      const center = (end + start) / 2;
      box(shell, 'steel', side * 1.39, 1.55, center, 0.08, 0.82, span);
      box(shell, 'teal', side * 1.435, 1.78, center, 0.02, 0.27, span);
      if (sagara) box(shell, 'signalGold', side * 1.448, 1.56, center, .015, .065, span);
      box(shell, 'steel', side * 1.39, 3.21, center, 0.08, 0.58, span);
      box(shell, 'glass', side * 1.399, 2.45, center, 0.044, 0.98, span);
      for (const edge of [start, end]) box(shell, 'steel', side * 1.40, 2.32, edge, 0.11, 2.38, 0.10);
      if (span < 1) continue;
      box(saloon, 'seat', side * 1.08, 1.56, center, 0.53, 0.16, span - 0.18);
      box(saloon, 'seat', side * 1.31, 1.84, center, 0.14, 0.49, span - 0.18);
      const seats = Math.floor((span - 0.12) / 0.45);
      for (let i = 0; i < seats; i++) seatSlots.push([side * 1.01, 1.65, center + (i - (seats - 1) / 2) * 0.45]);
    }
    for (const [index, z] of doorCenters.entries()) {
      const leaves = [-1, 1].map(end => {
        const name = `Door_${sideName}_${index + 1}_${end < 0 ? 'A' : 'B'}`;
        const part = makePart(name, [side * 1.455, 1.15, z + end * 0.46]);
        box(part, 'teal', 0, 0.35, 0, 0.075, 0.70, 0.90);
        box(part, 'glass', 0, 1.15, 0, 0.07, 0.90, 0.69);
        box(part, 'steel', 0, 1.78, 0, 0.075, 0.36, 0.90);
        for (const edge of [-0.40, 0.40]) box(part, 'steel', 0, 1.14, edge, 0.08, 0.92, 0.10);
        part.openOffset = end * 0.91;
        part.doorSide = sideName;
        parts.push(part);
        return name;
      });
      doors.push({ side: sideName, position: [side * 1.455, 1.15, z], clearWidthMeters: 1.8, leaves });
      if (lod <= 1) box(saloon, 'steel', side * 0.78, 2.18, z + 1.03, 0.055, 2.01, 0.055);
    }
  }
  box(saloon, 'dark', 0, 1.145, cab ? -1.11 : 0, 2.68, 0.058, cab ? 17.15 : 19.30);
  box(saloon, 'ivory', 0, 3.38, cab ? -1.11 : 0, 2.65, 0.07, cab ? 17.15 : 19.30);
  if (lod <= 1) {
    box(saloon, 'light', 0, 3.329, cab ? -1.11 : 0, 0.20, 0.025, cab ? 16.90 : 19.05);
    for (const x of [-0.55, 0.55]) {
      box(saloon, 'steel', x, 2.91, -0.9, 0.04, 0.04, 16.3);
      for (let z = -8.8; z < 7.3; z += lod === 0 ? 0.7 : 1.4) {
        box(saloon, 'ivory', x, 2.80, z, 0.035, 0.21, 0.035);
        box(saloon, 'ivory', x, 2.69, z, 0.035, 0.04, 0.12);
      }
    }
  }
  for (let z = -9.1; z <= (cab ? 7.25 : 9.25); z += 0.49) {
    if (doorCenters.some(center => Math.abs(center - z) < 1.03)) continue;
    for (const x of [-0.49, 0, 0.49]) standingSlots.push([x, 1.18, Number(z.toFixed(3))]);
  }
  for (const z of [-6.6, 6.6]) {
    const bogie = makePart(z < 0 ? 'BogieRear' : 'BogieFront', [0, 0, z]);
    box(bogie, 'dark', 0, lod === 3 ? 0.37 : 0.55, 0, 2.21, lod === 3 ? 0.70 : 0.35, 2.75);
    for (const x of [-0.54, 0.54]) for (const axle of [-0.83, 0.83]) {
      const wheel = [x, 0.42, axle];
      if (lod <= 2) {
        bogie.cylinders ??= [];
        bogie.cylinders.push({ material: 'dark', center: wheel, radius: 0.42, width: 0.19, segments: [16, 8, 6][lod] });
      }
    }
    parts.push(bogie);
  }
  parts.push(under);
  const couplerSockets = [[0, 0.57, -10], [0, 0.57, 10]];
  for (const [, y, z] of couplerSockets) box(under, 'dark', 0, y, z, 0.22, 0.19, 0.5);
  if (lod <= 1) {
    box(under, 'dark', 0, 0.79, 0, 2.3, 0.38, 7.8);
    if (!cab) {
      box(shell, 'dark', 0, 3.94, 3, 1.38, 0.21, 0.95);
      box(shell, 'steel', 0, 4.12, 3, 1.1, 0.12, 0.16);
    }
  }
  if (cab) {
    box(cabin, 'ivory', 0, 2.17, 7.55, 2.72, 2.13, 0.12);
    box(cabin, 'dark', 0, 1.49, 9.16, 2.43, 0.62, 0.68);
    box(cabin, 'teal', -0.55, 1.57, 8.23, 0.50, 0.17, 0.51);
    box(cabin, 'teal', -0.55, 1.83, 7.99, 0.50, 0.54, 0.12);
    box(cabin, 'light', -0.51, 1.83, 9.14, 0.30, 0.04, 0.17);
    box(cabin, 'steel', -0.18, 1.88, 9.13, 0.04, 0.19, 0.04);
    if (lod <= 1) {
      box(cabin, 'roof', -.20, 1.84, 9.03, .95, .08, .42);
      box(cabin, 'dark', .12, 1.93, 9.14, .23, .12, .18);
      box(cabin, 'glass', .12, 1.99, 9.14, .15, .006, .12);
      for (const x of [-.62, -.49, -.36]) box(cabin, 'light', x, 1.885, 8.93, .07, .015, .065);
      box(cabin, 'brick', .21, 1.899, 8.89, .065, .035, .065);
      box(cabin, 'steel', -.18, 1.995, 9.13, .095, .045, .055);
      box(cabin, 'dark', sagara ? .62 : .79, 1.58, 8.14, .29, .14, .35);
    }
    parts.push(cabin);
  }

  for (const part of [shell, ...parts.filter(part => part.doorSide)]) {
    for (const shape of part.boxes) {
      if (shape.material === 'teal') shape.material = livery;
    }
  }
  return { parts, metadata: {
    lengthMeters: 20, dimensionsSource: 'synthetic', family, livery,
    bogieCentersZ: [-6.6, 6.6], couplerSockets, doors, seatSlots, standingSlots,
    capacity: { seated: seatSlots.length, standing: standingSlots.length, source: 'synthetic visual slots' },
    doorClipDurationSeconds: 1,
    aisle: { xMin: -0.71, xMax: 0.71, zMin: -9.1, zMax: cab ? 7.3 : 9.1 },
    driverCamera: cab ? { position: [-0.55, 2.43, 8.19], forward: [0, 0, 1] } : null,
  } };
}

export const stations = [
  { id: 'depok', label: 'Depok', canopyLength: 78, entranceZ: -36, trim: 'teal', boardingSides: [1, -1] },
  { id: 'citayam', label: 'Citayam', canopyLength: 62, entranceZ: 34, trim: 'roof', boardingSides: [-1, 1] },
  { id: 'bojong-gede', label: 'Bojong Gede', canopyLength: 90, entranceZ: -46, trim: 'brick', boardingSides: [-1, 1] },
];

const letters = {
  A: [14, 17, 17, 31, 17, 17, 17], B: [30, 17, 17, 30, 17, 17, 30],
  C: [14, 17, 16, 16, 16, 17, 14], D: [30, 17, 17, 17, 17, 17, 30],
  E: [31, 16, 16, 30, 16, 16, 31], G: [14, 17, 16, 23, 17, 17, 14],
  H: [17, 17, 17, 31, 17, 17, 17], L: [16, 16, 16, 16, 16, 16, 31],
  F: [31, 16, 16, 30, 16, 16, 16], Q: [14, 17, 17, 17, 21, 18, 13],
  I: [14, 4, 4, 4, 4, 4, 14], J: [7, 2, 2, 2, 18, 18, 12],
  K: [17, 18, 20, 24, 20, 18, 17], M: [17, 27, 21, 21, 17, 17, 17],
  N: [17, 25, 21, 19, 17, 17, 17], O: [14, 17, 17, 17, 17, 17, 14],
  P: [30, 17, 17, 30, 16, 16, 16], T: [31, 4, 4, 4, 4, 4, 4],
  R: [30, 17, 17, 30, 20, 18, 17], S: [15, 16, 16, 14, 1, 1, 30],
  U: [17, 17, 17, 17, 17, 17, 14], W: [17, 17, 17, 21, 21, 27, 17],
  V: [17, 17, 17, 17, 17, 10, 4], X: [17, 17, 10, 4, 10, 17, 17],
  Y: [17, 17, 10, 4, 4, 4, 4], Z: [31, 1, 2, 4, 8, 16, 31], ' ': [], '-': [0, 0, 0, 31, 0, 0, 0],
};

function signText(sign, name, side) {
  const width = name.length * 6 - 1;
  const pixel = Math.min(0.044, 2.65 / width);
  for (const [letter, character] of Array.from(name.toUpperCase()).entries()) {
    for (const [row, pattern] of letters[character].entries()) {
      for (let col = 0; col < 5; col++) {
        if (!(pattern & (16 >> col))) continue;
        box(sign, 'dark', side * -0.051, (3 - row) * pixel, side * (letter * 6 + col - (width - 1) / 2) * pixel,
          0.008, pixel, pixel);
      }
    }
  }
}

export const platformLength = 170;

export function station(config, lod, trackCenterOffsetsX = [-2.35, 2.35], railProfiles = []) {
  const parts = [];
  const boardingSides = config.boardingSides ?? [-1, 1];
  const platformInnerEdgesX = [];
  const platformEdges = [];
  const signageNodes = [];
  for (const [index, side] of boardingSides.entries()) {
    const name = `Track${index + 1}`;
    const innerEdge = trackCenterOffsetsX[index] + side * (config.boardingSides ? 1.675 : 1.6);
    const originX = innerEdge - side * 3.95;
    platformInnerEdgesX.push(innerEdge);
    const platform = makePart(`Platform_${name}`, [originX, 0, 0]);
    const canopy = makePart(`Canopy_${name}`, [originX, 0, 0]);
    const profile = railProfiles[index] ?? [[-platformLength / 2, trackCenterOffsetsX[index]], [platformLength / 2, trackCenterOffsetsX[index]]];
    platform.path = canopy.path = profile.map(([z, x]) => [z, x - trackCenterOffsetsX[index]]);
    platformEdges.push({
      side, width: 3.9, profile: platform.path.map(([z, dx]) => [z, innerEdge + dx]),
    });
    parts.push(platform, canopy);
    box(platform, 'concrete', side * 5.9, 0.55, 0, 3.9, 1.1, platformLength);
    box(platform, 'tactile', side * 4.24, 1.112, 0, 0.34, 0.025, platformLength);
    box(platform, 'ivory', side * 4.02, 1.11, 0, 0.14, 0.02, platformLength);
    box(canopy, config.trim, side * 5.93, 4.50, 0, 4.24, 0.20, config.canopyLength);
    box(canopy, 'roof', side * 6.05, 4.67, 0, 2.84, 0.14, config.canopyLength);
    for (let z = -config.canopyLength / 2 + 2; z < config.canopyLength / 2; z += 8) {
      box(canopy, 'dark', side * 7.17, 2.83, z, 0.17, 3.43, 0.17);
      if (lod === 0) box(canopy, 'light', side * 5.22, 4.37, z, 0.15, 0.06, 1.45);
    }
    if (lod === 0) {
      for (const z of [-19, 0, 19]) {
        box(platform, 'seat', side * 6.77, 1.56, z, 0.53, 0.13, 1.76);
        box(platform, 'dark', side * 6.77, 1.33, z, 0.36, 0.40, 0.14);
      }
      for (let z = -78; z <= 78; z += 6) box(platform, 'dark', side * 7.77, 1.65, z, 0.08, 1.1, 0.08);
      box(platform, 'dark', side * 7.77, 2.16, 0, 0.055, 0.07, 161);
    }
    const sign = makePart(`StationSign_${name}`, [originX + side * 5.55, 3.22, 0]);
    signageNodes.push(sign.name);
    box(sign, 'ivory', 0, 0, 0, 0.095, 0.53, 2.90);
    if (lod === 0) signText(sign, config.label, side);
    sign.extras = { label: config.label, panelNormal: [-side, 0, 0], printableWidthMeters: 2.65 };
    parts.push(sign);
  }
  const entrance = makePart('Entrance', [Math.max(0, trackCenterOffsetsX[1] - 2.35), 0, 0]);
  box(entrance, 'ivory', 10.45, 1.5, config.entranceZ, 4.9, 3.0, 10.2);
  box(entrance, config.trim, 10.45, 3.16, config.entranceZ, 5.5, 0.33, 11.1);
  box(entrance, 'glass', 10.45, 1.37, config.entranceZ + 5.12, 3.33, 2.36, 0.06);
  parts.push(entrance);
  return { parts, metadata: {
    ...config, boardingSides, accuracyClass: config.boardingSides ? 'synthetic-layout-aligned-to-osm-stop-markers' : 'synthetic-modular',
    platformLengthMeters: platformLength,
    trackCenterOffsetsX, platformInnerEdgesX, platformEdges, platformHeightMeters: 1.1,
    signageNodes,
  } };
}
