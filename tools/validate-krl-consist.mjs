import assert from 'node:assert/strict';
import { sampleProfile } from '../viewer/public/station-frame.js';

function centerline(profile, marker) {
  const origin = [marker, sampleProfile(profile, marker)];
  const segments = [...profile.filter(([z]) => z < marker), origin, ...profile.filter(([z]) => z > marker)];
  let travelled = 0;
  const measured = segments.map(([z, x], index) => {
    if (index) travelled += Math.hypot(z - segments[index - 1][0], x - segments[index - 1][1]);
    return { z, x, distance: travelled };
  });
  const start = measured.find(point => point.z === marker).distance;
  return offset => {
    const distance = start + offset;
    const index = measured.findIndex(point => point.distance >= distance);
    assert(index > 0, 'Consist must fit inside the fitted track profile');
    const from = measured[index - 1], to = measured[index];
    const t = (distance - from.distance) / (to.distance - from.distance);
    return { x: from.x + (to.x - from.x) * t, z: from.z + (to.z - from.z) * t };
  };
}

export function validateConsist(metadata, trackIndex, marker, example, carTypes) {
  const edge = metadata.platformEdges[trackIndex];
  const [minZ] = edge.profile[0];
  const [maxZ] = edge.profile.at(-1);
  const setback = metadata.platformInnerEdgesX[trackIndex] - metadata.trackCenterOffsetsX[trackIndex];
  const at = centerline(edge.profile.map(([z, x]) => [z, x - setback]), marker[2]);
  const length = example.units.reduce((sum, unit) => sum + unit.count * carTypes[unit.model].lengthMeters, 0);
  let distance = length / 2;
  const gaps = [];
  for (const { model, count, yawRadians } of example.units) {
    const car = carTypes[model];
    const direction = yawRadians === Math.PI ? -1 : 1;
    for (let i = 0; i < count; i++) {
      const center = distance - car.lengthMeters / 2;
      distance -= car.lengthMeters;
      const back = at(center + car.bogieCentersZ[0]);
      const front = at(center + car.bogieCentersZ[1]);
      const chord = Math.hypot(front.x - back.x, front.z - back.z);
      const sin = direction * (front.x - back.x) / chord;
      const cos = direction * (front.z - back.z) / chord;
      const carX = (front.x + back.x) / 2, carZ = (front.z + back.z) / 2;
      const doors = car.doors.filter(door => Math.sign(door.position[0]) * direction === edge.side);
      assert.equal(doors.length, 4, model);
      for (const { position: [x, y, z], clearWidthMeters } of doors) {
        assert(Math.abs(y - metadata.platformHeightMeters - .05) < .001, 'Synthetic sill-to-deck step');
        for (const fraction of [-.5, 0, .5]) {
          const opening = z + fraction * clearWidthMeters;
          const doorZ = carZ + opening * cos - x * sin;
          const doorX = carX + opening * sin + x * cos;
          assert(doorZ >= minZ && doorZ <= maxZ, 'Door opening falls past end of deck');
          const gap = (sampleProfile(edge.profile, doorZ) - doorX) * edge.side;
          assert(gap >= .12 && gap <= .32, `${metadata.id}/${trackIndex + 1} consist gap ${gap.toFixed(3)} m`);
          gaps.push(gap);
        }
      }
    }
  }
  return gaps;
}
