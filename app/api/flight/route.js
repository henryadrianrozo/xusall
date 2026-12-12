// PARKED (2026-12-11): XUsTravel 1.1 does not call this. Adrian chose the
// free flow (the app opens Google's flight status instead). Keep it for paid
// autofill later; before switching it on, add a key, point the app at it and
// put the lookup back in the XUsTravel privacy policy.
//
// Flight lookup for XUsTravel: a flight number and a date in, the route,
// local times, terminals and gates out. The app calls this instead of the
// data provider so the provider's key never ships inside the app, and so the
// provider can change without an app update. Nothing is logged or stored.
//
// Provider: AeroDataBox. Set ONE of these in the Vercel project:
//   AERODATABOX_API_MARKET_KEY  (api.market)
//   AERODATABOX_RAPIDAPI_KEY    (rapidapi.com)
// Without a key the route answers 503 and the app offers manual entry.

const NUMBER = /^[A-Z0-9]{2,3}[0-9]{1,4}[A-Z]?$/;
const DATE = /^\d{4}-\d{2}-\d{2}$/;

export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const number = (params.get('number') || '').toUpperCase().replace(/[\s-]/g, '');
  const date = params.get('date') || '';
  if (!NUMBER.test(number) || !DATE.test(date)) {
    return Response.json({ error: 'bad_request' }, { status: 400 });
  }

  const provider = providerRequest(number, date);
  if (!provider) return Response.json({ error: 'not_configured' }, { status: 503 });

  let res;
  try {
    res = await fetch(provider.url, { headers: provider.headers, next: { revalidate: 1800 } });
  } catch {
    return Response.json({ error: 'unavailable' }, { status: 502 });
  }
  if (res.status === 204 || res.status === 404) {
    return Response.json({ flights: [] }, { status: 404 });
  }
  if (!res.ok) return Response.json({ error: 'unavailable' }, { status: 502 });

  const data = await res.json().catch(() => []);
  const flights = (Array.isArray(data) ? data : []).map(leg).filter((f) => f.origin && f.destination);
  return Response.json(
    { flights },
    {
      status: flights.length ? 200 : 404,
      headers: { 'Cache-Control': 'public, s-maxage=1800, stale-while-revalidate=600' }
    }
  );
}

function providerRequest(number, date) {
  const path = `flights/number/${encodeURIComponent(number)}/${date}?withAircraftImage=false&withLocation=false&dateLocalRole=Departure`;
  if (process.env.AERODATABOX_API_MARKET_KEY) {
    return {
      url: `https://prod.api.market/api/v1/aedbx/aerodatabox/${path}`,
      headers: { 'x-api-market-key': process.env.AERODATABOX_API_MARKET_KEY, accept: 'application/json' }
    };
  }
  if (process.env.AERODATABOX_RAPIDAPI_KEY) {
    return {
      url: `https://aerodatabox.p.rapidapi.com/${path}`,
      headers: {
        'x-rapidapi-key': process.env.AERODATABOX_RAPIDAPI_KEY,
        'x-rapidapi-host': 'aerodatabox.p.rapidapi.com',
        accept: 'application/json'
      }
    };
  }
  return null;
}

// "2026-12-20 08:15-05:00" (airport local) to "2026-12-20T08:15".
function local(point) {
  const t = point?.scheduledTime?.local || point?.scheduledTimeLocal || '';
  const m = /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2})/.exec(t);
  return m ? `${m[1]}T${m[2]}` : '';
}

function leg(f) {
  const dep = f.departure || {};
  const arr = f.arrival || {};
  return {
    airline: f.airline?.iata || '',
    airlineName: f.airline?.name || '',
    number: (f.number || '').replace(/\s/g, ''),
    origin: dep.airport?.iata || '',
    destination: arr.airport?.iata || '',
    departure: local(dep),
    arrival: local(arr),
    departureTerminal: dep.terminal || '',
    departureGate: dep.gate || '',
    arrivalTerminal: arr.terminal || '',
    arrivalGate: arr.gate || '',
    baggage: arr.baggageBelt || '',
    aircraft: f.aircraft?.model || ''
  };
}
