const parameters = {
  calendar: { timeZone: 'Asia/Jakarta', daysOfWeek: [1, 2, 3, 4, 5, 6, 7] },
  firstDeparture: 6 * 3600,
  lastDeparture: 22 * 3600,
  intervalSeconds: 15 * 60,
  dwellSeconds: 45,
  averageMetersPerSecond: 12.5,
};

export function buildSchedule(routes) {
  const trips = [];
  for (const [index, route] of routes.entries()) {
    const stops = index === 0 ? route.stops : [...route.stops].reverse();
    for (let start = parameters.firstDeparture; start <= parameters.lastDeparture; start += parameters.intervalSeconds) {
      let departure = start;
      const times = stops.map((stop, stopIndex) => {
        const previous = stops[stopIndex - 1];
        const arrival = previous
          ? departure + Math.ceil(Math.abs(stop.chainageMeters - previous.chainageMeters) / parameters.averageMetersPerSecond)
          : null;
        departure = arrival === null ? start : arrival + parameters.dwellSeconds;
        return {
          stationId: stop.stationId,
          arrival,
          departure: stopIndex === stops.length - 1 ? null : departure,
        };
      });
      trips.push({
        id: `SIM-DCBG-${String(trips.length + 1).padStart(3, '0')}`,
        routeId: route.id,
        direction: index === 0 ? 'forward' : 'reverse',
        stops: times,
      });
    }
  }
  return {
    scheduleSourceClass: 'synthetic',
    label: 'Jadwal simulasi (sintetis)',
    ...parameters,
    trips,
  };
}
