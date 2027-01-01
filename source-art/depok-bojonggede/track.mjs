import { box, makePart } from './models.mjs';

export const trackProfile = {
  gaugeMeters: 1.067,
  railWidthMeters: 0.086,
  railHeightMeters: 0.13,
  sleeperWidthMeters: 1.9,
  sleeperDepthMeters: 0.22,
  sleeperHeightMeters: 0.12,
  sleeperSpacingMeters: 0.72,
  ballastTopWidthMeters: 2.4,
  ballastBaseWidthMeters: 3.2,
  ballastDepthMeters: 0.26,
  verticalDatum: 'railhead at Y=0; nominal flat prototype',
};

export function straightTrack() {
  const p = trackProfile;
  const length = 7.2;
  const rails = makePart('Rails');
  const sleepers = makePart('Sleepers');
  const ballast = makePart('Ballast');
  for (const side of [-1, 1]) {
    box(rails, 'steel', side * (p.gaugeMeters + p.railWidthMeters) / 2,
      -p.railHeightMeters / 2, 0, p.railWidthMeters, p.railHeightMeters, length);
  }
  for (let i = 0; i < 10; i++) {
    box(sleepers, 'concrete', 0, -p.railHeightMeters - p.sleeperHeightMeters / 2,
      (i - 4.5) * p.sleeperSpacingMeters, p.sleeperWidthMeters, p.sleeperHeightMeters, p.sleeperDepthMeters);
  }
  ballast.prisms = [{
    material: 'ballast', length,
    section: [
      [-p.ballastBaseWidthMeters / 2, -p.railHeightMeters - p.sleeperHeightMeters - p.ballastDepthMeters],
      [p.ballastBaseWidthMeters / 2, -p.railHeightMeters - p.sleeperHeightMeters - p.ballastDepthMeters],
      [p.ballastTopWidthMeters / 2, -p.railHeightMeters - p.sleeperHeightMeters],
      [-p.ballastTopWidthMeters / 2, -p.railHeightMeters - p.sleeperHeightMeters],
    ],
  }];
  return { parts: [rails, sleepers, ballast], metadata: { lengthMeters: length, ...p } };
}
