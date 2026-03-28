import { useEffect, useState } from "react";

/**
 * MapView 컴포넌트 — Leaflet(OpenStreetMap) 기반
 * SSR 환경에서 dynamic import로 사용 필요
 */
export default function MapView({ venues, selectedVenueId, onSelectVenue, compareList = [] }) {
  const [mapReady, setMapReady] = useState(false);
  const [L, setL] = useState(null);
  const [MapContainer, setMapContainer] = useState(null);
  const [TileLayer, setTileLayer] = useState(null);
  const [Marker, setMarker] = useState(null);
  const [Popup, setPopup] = useState(null);

  useEffect(() => {
    // Dynamic import for SSR compatibility
    Promise.all([
      import("leaflet"),
      import("react-leaflet"),
    ]).then(([leaflet, reactLeaflet]) => {
      setL(leaflet.default);
      setMapContainer(() => reactLeaflet.MapContainer);
      setTileLayer(() => reactLeaflet.TileLayer);
      setMarker(() => reactLeaflet.Marker);
      setPopup(() => reactLeaflet.Popup);

      // Fix default icon issue
      delete leaflet.default.Icon.Default.prototype._getIconUrl;
      leaflet.default.Icon.Default.mergeOptions({
        iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
        iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
        shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
      });

      setMapReady(true);
    });
  }, []);

  if (!mapReady || !MapContainer) {
    return (
      <div className="w-full h-full flex items-center justify-center"
        style={{ background: "var(--color-cream-100)" }}>
        <div className="text-center animate-pulse">
          <div className="text-4xl mb-3">🗺️</div>
          <p className="text-sm" style={{ color: "var(--color-text-muted)" }}>지도를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  const createCustomIcon = (venue) => {
    const isSelected = selectedVenueId === venue.id;
    const isCompared = compareList.includes(venue.id);

    return L.divIcon({
      className: "custom-marker",
      html: `
        <div class="marker-pin ${isSelected ? 'active' : ''}" 
             style="${isCompared && !isSelected ? 'background: linear-gradient(135deg, #3B82F6, #1D4ED8);' : ''}">
        </div>
        <div class="marker-label">${venue.name.length > 8 ? venue.name.slice(0, 8) + '…' : venue.name}</div>
      `,
      iconSize: [36, 48],
      iconAnchor: [18, 48],
      popupAnchor: [0, -48],
    });
  };

  // 영등포/구로/신도림 중심
  const center = [37.514, 126.895];

  return (
    <MapContainer
      center={center}
      zoom={14}
      className="w-full h-full"
      style={{ borderRadius: "var(--radius-lg)" }}
      zoomControl={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
      />
      {venues.map((venue) => (
        <Marker
          key={venue.id}
          position={[venue.latitude, venue.longitude]}
          icon={createCustomIcon(venue)}
          eventHandlers={{
            click: () => onSelectVenue(venue.id),
          }}
        >
          <Popup>
            <VenuePopup venue={venue} />
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

function VenuePopup({ venue }) {
  const mealTypeLabel = {
    BUFFET: "뷔페",
    KOREAN_COURSE: "한상차림",
    MIXED: "뷔페+한상",
  };

  return (
    <div className="p-3" style={{ minWidth: 220, fontFamily: "var(--font-sans)" }}>
      <h4 className="text-sm font-bold mb-1" style={{ color: "var(--color-text-primary)" }}>
        {venue.name}
      </h4>
      <p className="text-xs mb-2" style={{ color: "var(--color-text-muted)" }}>
        🚇 {venue.nearestStation}
      </p>
      <div className="flex flex-wrap gap-2 text-xs" style={{ color: "var(--color-text-secondary)" }}>
        <span>🍽️ {mealTypeLabel[venue.mealType]}</span>
        <span>👥 {venue.minGuarantee}명~</span>
        <span>💰 {venue.estCostMin}만~</span>
      </div>
      <div className="mt-2 pt-2 text-xs font-medium text-center"
        style={{
          borderTop: "1px solid var(--color-border-light)",
          color: "var(--color-gold-600)",
        }}>
        클릭하여 상세 보기 →
      </div>
    </div>
  );
}
