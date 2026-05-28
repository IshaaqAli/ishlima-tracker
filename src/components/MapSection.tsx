import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// ─── Stop data ───────────────────────────────────────────────────────────────
const STOPS = [
  {
    id: 'fitzbillies',
    name: 'Fitzbillies',
    coords: [52.2020571, 0.1181075] as [number, number],
    time: '10:00',
    note: 'Chelsea buns + coffee to start.',
  },
  {
    id: 'photo-booth',
    name: 'Photo Booth (Snappy Snaps)',
    coords: [52.2047837, 0.1217417] as [number, number],
    time: '11:15',
    note: 'Photo-booth pit stop.',
  },
  {
    id: 'little-petra',
    name: 'Little Petra',
    coords: [52.1966128, 0.1295807] as [number, number],
    time: '12:00',
    note: 'Lunch. Hummus + mixed grill.',
  },
  {
    id: 'kanto-bakery',
    name: 'Kanto Bakery',
    coords: [52.1887058, 0.1395593] as [number, number],
    time: '13:45',
    note: 'Matcha + animal drawings.',
  },
  {
    id: 'grill-plug',
    name: 'The Grill Plug',
    coords: [52.2072362, 0.1665145] as [number, number],
    time: '17:00',
    note: 'Order in for the evening.',
  },
] as const;

// ─── Numbered marker icon ─────────────────────────────────────────────────────
function makeNumberedIcon(n: number) {
  return L.divIcon({
    className: '',
    html: `<div style="
      background:linear-gradient(135deg,#D4145A,#FF4D88);
      color:#fff;
      border-radius:50%;
      width:34px;
      height:34px;
      display:flex;
      align-items:center;
      justify-content:center;
      font-weight:700;
      font-size:14px;
      border:3px solid #fff;
      box-shadow:0 2px 10px rgba(212,20,90,0.35);
      font-family:'DM Sans',sans-serif;
    ">${n}</div>`,
    iconSize: [34, 34],
    iconAnchor: [17, 17],
    popupAnchor: [0, -20],
  });
}

// ─── Auto-fit bounds on mount ────────────────────────────────────────────────
function FitBounds() {
  const map = useMap();
  useEffect(() => {
    const bounds = L.latLngBounds(STOPS.map((s) => s.coords));
    map.fitBounds(bounds, { padding: [36, 36] });
  }, [map]);
  return null;
}

// ─── Google Maps switch comment ───────────────────────────────────────────────
// To use Google Maps instead of OpenStreetMap:
// 1. Set VITE_GOOGLE_MAPS_API_KEY in your .env
// 2. Replace <TileLayer> with the @googlemaps/js-api-loader approach (see README §7)
// The Leaflet map below is the no-key default that works out-of-the-box.

export function MapSection() {
  return (
    <section className="px-4 pt-4 pb-2">
      <h2 className="font-serif text-xl text-pink-deep mb-3 px-1">Today's Route</h2>

      <div className="rounded-2xl overflow-hidden shadow-card border border-pink-border">
        <MapContainer
          center={STOPS[0].coords}
          zoom={13}
          style={{ height: '300px', width: '100%' }}
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {/* Dashed route line */}
          <Polyline
            positions={STOPS.map((s) => s.coords)}
            pathOptions={{ color: '#D4145A', weight: 3, dashArray: '8 5', opacity: 0.85 }}
          />

          {/* Numbered stop markers */}
          {STOPS.map((stop, i) => (
            <Marker key={stop.id} position={stop.coords} icon={makeNumberedIcon(i + 1)}>
              <Popup>
                <div style={{ fontFamily: 'DM Sans, sans-serif', minWidth: 160 }}>
                  <div style={{ fontWeight: 700, color: '#D4145A', marginBottom: 2 }}>
                    {i + 1}. {stop.name}
                  </div>
                  <div style={{ color: '#888', fontSize: 12 }}>🕐 {stop.time}</div>
                  <div style={{ marginTop: 4, fontSize: 13 }}>{stop.note}</div>
                </div>
              </Popup>
            </Marker>
          ))}

          <FitBounds />
        </MapContainer>
      </div>

      {/* Stop pills below map */}
      <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-hide">
        {STOPS.map((s, i) => (
          <div
            key={s.id}
            className="flex-shrink-0 flex items-center gap-1.5 bg-white rounded-full px-3 py-1.5
                       border border-pink-border shadow-sm text-xs font-sans text-pink-deep"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-pink-deep to-pink-hot
                             text-white flex items-center justify-center font-bold text-[10px] flex-shrink-0">
              {i + 1}
            </span>
            <span className="whitespace-nowrap">{s.name.split(' (')[0]}</span>
            <span className="text-pink-deep/40">{s.time}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
