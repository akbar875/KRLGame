import assert from 'node:assert/strict';

const metresPerDegree = 6371008.8 * Math.PI / 180;
const round = value => Math.round(value * 1000) / 1000;

function closestAlong([x, z], points) {
  let along = 0;
  let closest = { distance: Infinity };
  for (let i = 1; i < points.length; i++) {
    const [ax, az] = points[i - 1];
    const [bx, bz] = points[i];
    const dx = bx - ax, dz = bz - az;
    const length = Math.hypot(dx, dz);
    if (!length) continue;
    const t = Math.min(1, Math.max(0, ((x - ax) * dx + (z - az) * dz) / length ** 2));
    const distance = Math.hypot(x - ax - t * dx, z - az - t * dz);
    if (distance < closest.distance) closest = { distance, along: along + t * length };
    along += length;
  }
  return closest;
}

export function buildStopEvidence(graph, snapshot, evidence) {
  const nodes = new Map(graph.nodes.map(item => [item.id, item]));
  const lines = new Map(snapshot.elements.filter(item => item.type === 'way').map(item => [item.id, item]));
  const evidenceWays = new Map(evidence.ways.map(item => [item.id, item]));
  const stops = new Map(evidence.stops.map(item => [item.id, item]));
  const { lon: originLon, lat: originLat } = graph.reference;
  const eastScale = metresPerDegree * Math.cos(originLat * Math.PI / 180);
  const xy = ({ lon, lat }) => [(lon - originLon) * eastScale, (originLat - lat) * metresPerDegree];
  const stations = graph.stations.map((station, index) => {
    const platforms = station.platformWayIds.map(id => {
      const way = evidenceWays.get(id);
      assert.equal(way.tags.railway, 'platform', id);
      return { osmWayId: id, ref: way.tags.ref ?? null,
        heightTag: way.tags.height ?? null, elevationTag: way.tags.ele ?? null };
    });
    const tracks = graph.routes.map(route => {
      const marker = station.stops.find(item => item.id === route.stops[index].nodeId);
      const way = evidenceWays.get(marker.osmWayId);
      const match = way.nodes.filter(id => stops.has(id));
      assert.equal(match.length, 1, `${station.id}/${route.id} needs one mapped stop on the rail way`);
      const stop = stops.get(match[0]);
      assert.equal(stop.tags.public_transport, 'stop_position', stop.id);
      const relations = evidence.relations.filter(relation => relation.members.some(member =>
        member.type === 'node' && member.ref === stop.id && member.role.startsWith('stop')));
      assert(relations.length > 0, stop.id);
      const points = lines.get(way.id).geometry.map(xy);
      const [x, , z] = nodes.get(marker.id).position;
      const comparison = closestAlong(xy(stop), points);
      assert(comparison.distance < .1, `Review OSM snapshot mismatch at ${stop.id}`);
      return {
        trackId: route.id, osmRailWayId: way.id, simulationMarkerId: marker.id,
        mappedStop: {
          osmNodeId: stop.id, version: stop.version, coordinates: [stop.lon, stop.lat],
          relations: relations.map(({ id, version, name }) => ({ id, version, name })),
          distanceAlongRailFromSimulationMarkerMeters: round(Math.abs(comparison.along - closestAlong([x, z], points).along)),
          distanceFromRailCentrelineMeters: round(comparison.distance),
        },
        operationalStop: { status: 'unverified', chainageMeters: null },
        platformHeightAboveRailhead: { status: 'unverified', meters: null },
      };
    });
    return { id: station.id, platforms, tracks };
  });
  return {
    accuracyClass: 'mapped-stops-with-unverified-operational-datum',
    heightDatum: 'Vertical distance between running rail head and adjacent platform top',
    stations,
  };
}
