import * as THREE from 'three';

const metersPerDegree = 6371008.8 * Math.PI / 180;
const up = new THREE.Vector3(0, 1, 0);
export const sideX = { left: 1, right: -1 };

export function project(lon, lat, reference) {
  return new THREE.Vector3(
    (lon - reference.lon) * metersPerDegree * Math.cos(reference.lat * Math.PI / 180),
    0,
    (reference.lat - lat) * metersPerDegree,
  );
}

export function stationFrame(routes, stationIndex) {
  const centers = [];
  const tangent = new THREE.Vector3();
  for (const route of routes) {
    const stop = route.stops[stationIndex];
    const index = route.samples.findIndex(sample => sample.nodeId === stop.nodeId);
    centers.push(route.points[index]);
    const from = Math.max(0, index - 1);
    const to = Math.min(route.points.length - 1, index + 1);
    tangent.add(route.points[to].clone().sub(route.points[from]).normalize());
  }
  tangent.normalize();
  const center = centers[0].clone().lerp(centers[1], .5);
  const yaw = Math.atan2(tangent.x, tangent.z);
  const local = point => point.clone().sub(center).applyAxisAngle(up, -yaw);
  return { center, yaw, local, trackCenters: centers.map(local) };
}

export function mappedPlatforms(geojson, reference, stationId, local) {
  return geojson.features.filter(feature =>
    feature.properties.role === 'mapped-platform' && feature.properties.stationId === stationId).map(feature => {
    const rings = feature.geometry.type === 'Polygon' ? feature.geometry.coordinates : [feature.geometry.coordinates];
    return {
      ref: feature.properties.ref,
      rings: rings.map(points => points.map(([lon, lat]) => local(project(lon, lat, reference)))),
      filled: feature.geometry.type === 'Polygon',
    };
  });
}

function crossSection(lines, z) {
  const intersections = [];
  for (const line of lines) for (let i = 1; i < line.length; i++) {
    const a = line[i - 1], b = line[i];
    if (z < Math.min(a.z, b.z) || z > Math.max(a.z, b.z)) continue;
    if (z === a.z && z === b.z) intersections.push(a.x, b.x);
    else intersections.push(THREE.MathUtils.lerp(a.x, b.x, (z - a.z) / (b.z - a.z)));
  }
  return intersections;
}

export function comparePlatforms(platforms, trainPosition, doors, prefabDecks) {
  const lines = platforms.flatMap(platform => platform.rings);
  const results = {};
  for (const side of ['left', 'right']) {
    const sign = sideX[side];
    const samples = doors.filter(door => door.side === side).map(door => {
      const [x, , z] = door.position;
      const distances = crossSection(lines, trainPosition.z + z)
        .map(edgeX => (edgeX - trainPosition.x) * sign)
        .filter(distance => distance >= 0 && distance <= 12);
      return distances.length ? Math.min(...distances) - Math.abs(x) : null;
    });
    const gaps = samples.filter(value => value !== null);
    const prefabGaps = [];
    for (const door of doors.filter(door => door.side === side)) {
      const doorZ = trainPosition.z + door.position[2];
      const doorOffset = Math.abs(door.position[0]);
      const gapsAtDoor = prefabDecks.flatMap(deck => {
        if (doorZ < deck.min.z || doorZ > deck.max.z) return [];
        const endpoints = [deck.min.x, deck.max.x].map(x => (x - trainPosition.x) * sign);
        const near = Math.max(0, Math.min(...endpoints));
        return Math.max(...endpoints) >= 0 && near <= 12 ? [near - doorOffset] : [];
      });
      if (gapsAtDoor.length) prefabGaps.push(Math.min(...gapsAtDoor));
    }
    results[side] = {
      count: gaps.length, total: samples.length,
      nearest: gaps.length ? Math.min(...gaps) : null, farthest: gaps.length ? Math.max(...gaps) : null,
      prefab: prefabGaps.length ? Math.min(...prefabGaps) : null,
    };
  }
  return results;
}

// Clip to the inspection area even if a long OSM edge crosses the entire window.
export function clipRail(points, limit) {
  const result = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    if (Math.max(a.z, b.z) < -limit || Math.min(a.z, b.z) > limit) continue;
    const from = a.clone();
    const to = b.clone();
    if (a.z < -limit || a.z > limit) from.lerp(b, (Math.sign(a.z) * limit - a.z) / (b.z - a.z));
    if (b.z < -limit || b.z > limit) to.lerp(a, (Math.sign(b.z) * limit - b.z) / (a.z - b.z));
    if (!result.length || result.at(-1).distanceToSquared(from) > 1e-9) result.push(from);
    if (result.at(-1).distanceToSquared(to) > 1e-9) result.push(to);
  }
  return result;
}
