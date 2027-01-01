export function stationPlacement(routes, stationIndex) {
  const centers = [];
  let dx = 0;
  let dz = 0;
  for (const route of routes) {
    const stop = route.stops[stationIndex];
    const index = route.samples.findIndex(sample => sample.nodeId === stop.nodeId);
    if (index < 0) throw new Error(`Missing stop ${stop.nodeId}`);
    centers.push(route.points[index]);
    const [ax, , az] = route.points[Math.max(0, index - 1)];
    const [bx, , bz] = route.points[Math.min(route.points.length - 1, index + 1)];
    const length = Math.hypot(bx - ax, bz - az);
    if (length > 0) {
      dx += (bx - ax) / length;
      dz += (bz - az) / length;
    }
  }
  const center = centers[0].map((value, axis) => (value + centers[1][axis]) / 2);
  const yaw = Math.atan2(dx, dz);
  const cos = Math.cos(yaw), sin = Math.sin(yaw);
  const local = ([x, y, z]) => [
    (x - center[0]) * cos - (z - center[2]) * sin,
    y - center[1],
    (x - center[0]) * sin + (z - center[2]) * cos,
  ];
  return { center, yaw, local, trackCenters: centers.map(local) };
}

export function sampleProfile(profile, z) {
  const upper = profile.findIndex(point => point[0] >= z);
  if (upper === 0) return profile[0][1];
  if (upper === -1) return profile.at(-1)[1];
  const [az, ax] = profile[upper - 1];
  const [bz, bx] = profile[upper];
  return ax + (bx - ax) * (z - az) / (bz - az);
}
