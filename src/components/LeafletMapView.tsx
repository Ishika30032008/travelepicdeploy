import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { PlaceItem } from '../types';

interface LeafletMapViewProps {
  center: { lat: number; lng: number };
  places: PlaceItem[];
  redPins?: boolean;
  showRouteLine?: boolean;
  animatePlaneAlongRoute?: boolean;
  onAnimationComplete?: () => void;
  className?: string;
}

function createRedPinIcon(labelNumber?: number) {
  return L.divIcon({
    className: 'te-red-pin',
    html: `<div style="position:relative;width:32px;height:40px;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 4px 6px rgba(190,18,60,0.45));">
      <svg viewBox="0 0 32 42" width="32" height="40" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 1C7.7 1 1 7.7 1 16c0 10.7 15 24 15 24s15-13.3 15-24C31 7.7 24.3 1 16 1z" fill="#e11d48" stroke="#ffffff" stroke-width="2.5"/>
        <circle cx="16" cy="15.5" r="7.5" fill="#ffffff"/>
      </svg>
      ${
        labelNumber !== undefined
          ? `<span style="position:absolute;top:7px;font-size:11px;font-weight:800;color:#be123c;font-family:Outfit,sans-serif;">${labelNumber}</span>`
          : `<span style="position:absolute;top:11px;width:7px;height:7px;border-radius:999px;background:#be123c;"></span>`
      }
    </div>`,
    iconSize: [32, 40],
    iconAnchor: [16, 40],
    popupAnchor: [0, -36],
  });
}

function createPlaneMarkerIcon(bearingDeg: number) {
  return L.divIcon({
    className: 'te-plane-marker',
    html: `<div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;transform:rotate(${bearingDeg}deg);filter:drop-shadow(0 6px 8px rgba(14,116,144,0.45));transition:transform 0.12s linear;">
      <svg viewBox="0 0 24 24" width="34" height="34" fill="#0ea5e9" stroke="#ffffff" stroke-width="1.3">
        <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
      </svg>
    </div>`,
    iconSize: [42, 42],
    iconAnchor: [21, 21],
  });
}

function computeBearing(a: { lat: number; lng: number }, b: { lat: number; lng: number }): number {
  const dy = b.lat - a.lat;
  const dx = (b.lng - a.lng) * Math.cos(((a.lat + b.lat) * Math.PI) / 360);
  // SVG airplane points UP (0 deg = North)
  return (Math.atan2(dx, dy) * 180) / Math.PI;
}

export function LeafletMapView({
  center,
  places,
  redPins = true,
  showRouteLine = false,
  animatePlaneAlongRoute = false,
  onAnimationComplete,
  className = 'w-full h-full min-h-[300px]',
}: LeafletMapViewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerGroupRef = useRef<L.LayerGroup | null>(null);
  const rafRef = useRef<number | null>(null);

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: [center.lat, center.lng],
      zoom: 12,
      zoomControl: true,
      scrollWheelZoom: true,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors',
      maxZoom: 18,
    }).addTo(map);

    const group = L.layerGroup().addTo(map);
    mapRef.current = map;
    layerGroupRef.current = group;

    // Ensure container size is measured correctly after mount transitions
    const t = window.setTimeout(() => map.invalidateSize(), 180);

    return () => {
      window.clearTimeout(t);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      map.remove();
      mapRef.current = null;
      layerGroupRef.current = null;
    };
  }, []);

  // Update markers, bounds, route line & animated hop-by-hop airplane
  useEffect(() => {
    const map = mapRef.current;
    const group = layerGroupRef.current;
    if (!map || !group) return;

    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    group.clearLayers();
    map.invalidateSize();

    if (places.length === 0) {
      map.setView([center.lat, center.lng], 12, { animate: true });
      L.marker([center.lat, center.lng], { icon: createRedPinIcon() })
        .bindPopup('<strong>Main Destination (ATT)</strong>')
        .addTo(group);
      return;
    }

    const latLngs: L.LatLngExpression[] = [];

    places.forEach((p, idx) => {
      const pos: L.LatLngExpression = [p.lat, p.lng];
      latLngs.push(pos);
      const marker = L.marker(pos, {
        icon: redPins ? createRedPinIcon(idx + 1) : createRedPinIcon(),
      }).bindPopup(
        `<div style="font-family:Nunito,sans-serif;">
          <strong style="color:#be123c;">#${idx + 1} ${p.name}</strong>
          ${p.category ? `<div style="font-size:11px;color:#475569;">${p.category}</div>` : ''}
        </div>`
      );
      marker.addTo(group);
    });

    if (showRouteLine && latLngs.length >= 2) {
      L.polyline(latLngs, {
        color: '#0284c7',
        weight: 4,
        dashArray: '10, 10',
        opacity: 0.85,
      }).addTo(group);
    }

    if (latLngs.length === 1) {
      map.setView(latLngs[0], 13, { animate: true });
    } else {
      const bounds = L.latLngBounds(latLngs);
      map.fitBounds(bounds, { padding: [52, 52], maxZoom: 14, animate: true });
    }

    // Animate plane flying from place to place along finalized route order
    if (animatePlaneAlongRoute && places.length >= 2) {
      const bearing0 = computeBearing(places[0], places[1]);
      const planeMarker = L.marker([places[0].lat, places[0].lng], {
        icon: createPlaneMarkerIcon(bearing0),
        zIndexOffset: 1000,
      }).addTo(group);

      const completedPath = L.polyline([[places[0].lat, places[0].lng]], {
        color: '#e11d48',
        weight: 4.5,
        opacity: 0.9,
      }).addTo(group);

      let legIdx = 0;
      let startTime = performance.now();
      const msPerLeg = 1450;
      const trailPoints: L.LatLngExpression[] = [[places[0].lat, places[0].lng]];

      const step = (now: number) => {
        if (!mapRef.current) return;
        const from = places[legIdx];
        const to = places[legIdx + 1];
        if (!from || !to) {
          onAnimationComplete?.();
          return;
        }
        const t = Math.min(1, (now - startTime) / msPerLeg);
        // Smooth ease in-out
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const lat = from.lat + (to.lat - from.lat) * eased;
        const lng = from.lng + (to.lng - from.lng) * eased;
        const bearing = computeBearing(from, to);

        planeMarker.setLatLng([lat, lng]);
        planeMarker.setIcon(createPlaneMarkerIcon(bearing));
        completedPath.setLatLngs([...trailPoints, [lat, lng]]);

        if (t >= 1) {
          trailPoints.push([to.lat, to.lng]);
          legIdx += 1;
          startTime = now;
          if (legIdx >= places.length - 1) {
            onAnimationComplete?.();
            return;
          }
        }
        rafRef.current = requestAnimationFrame(step);
      };

      const startTimer = window.setTimeout(() => {
        startTime = performance.now();
        rafRef.current = requestAnimationFrame(step);
      }, 450);

      return () => {
        window.clearTimeout(startTimer);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }
  }, [center.lat, center.lng, places, redPins, showRouteLine, animatePlaneAlongRoute]);

  return (
    <div
      ref={containerRef}
      className={`${className} rounded-3xl overflow-hidden shadow-inner border-2 border-white/80`}
      aria-label="Interactive world trip map"
    />
  );
}
