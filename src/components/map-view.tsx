import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, useMap } from "react-leaflet";
import L from "leaflet";
import { CATEGORY_BY_ID, type Place } from "@/components/map-data";

const CENTER: [number, number] = [55.6798, 12.587];

function makeIcon(color: string, highlighted: boolean) {
  const size = highlighted ? 38 : 28;
  const ring = highlighted
    ? `<circle cx="14" cy="14" r="13" fill="none" stroke="${color}" stroke-opacity="0.35" stroke-width="6"/>`
    : "";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" width="${size}" height="${size}">
      ${ring}
      <circle cx="14" cy="14" r="9" fill="${color}" stroke="white" stroke-width="3"/>
    </svg>`;
  return L.divIcon({
    html: svg,
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function FocusController({
  places,
  selectedId,
}: {
  places: Place[];
  selectedId: string | null;
}) {
  const map = useMap();

  // Fit bounds when the visible-place set changes (but no specific selection).
  useEffect(() => {
    if (selectedId) return;
    if (places.length === 0) return;
    if (places.length === 1) {
      map.flyTo([places[0].lat, places[0].lng], 16, { duration: 0.6 });
      return;
    }
    const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng]));
    map.flyToBounds(bounds, { padding: [40, 40], duration: 0.6 });
  }, [places, selectedId, map]);

  // Fly to selection.
  useEffect(() => {
    if (!selectedId) return;
    const p = places.find((x) => x.id === selectedId);
    if (!p) return;
    map.flyTo([p.lat, p.lng], 17, { duration: 0.6 });
  }, [selectedId, places, map]);

  // Ensure the map sizes correctly inside flex containers.
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 50);
    return () => clearTimeout(t);
  }, [map]);

  return null;
}

export function MapView({
  places,
  selectedId,
  onSelect,
}: {
  places: Place[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}) {
  // Leaflet needs `window`. Defer mounting until after hydration.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="h-full w-full bg-slate-100 animate-pulse rounded-2xl" />
    );
  }

  return (
    <MapContainer
      center={CENTER}
      zoom={15}
      scrollWheelZoom
      className="h-full w-full rounded-2xl overflow-hidden"
      style={{ background: "#e2e8f0" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FocusController places={places} selectedId={selectedId} />
      {places.map((p) => {
        const cat = CATEGORY_BY_ID[p.categoryId];
        const highlighted = selectedId === p.id;
        return (
          <Marker
            key={p.id}
            position={[p.lat, p.lng]}
            icon={makeIcon(cat?.color ?? "#334155", highlighted)}
            zIndexOffset={highlighted ? 1000 : 0}
            eventHandlers={{ click: () => onSelect(p.id) }}
          />
        );
      })}
    </MapContainer>
  );
}
