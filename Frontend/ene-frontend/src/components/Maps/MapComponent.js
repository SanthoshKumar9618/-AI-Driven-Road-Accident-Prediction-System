import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MapComponent = ({ sourceCoords, destCoords, routeData, riskAreas }) => {
  const mapContainer = useRef(null);
  const map = useRef(null);
  const routeLayer = useRef(null);
  const markers = useRef([]);
  const riskLayers = useRef([]);

  // Initialize the map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    map.current = L.map(mapContainer.current).setView([0, 0], 1);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map.current);

    return () => {
      map.current?.remove();
    };
  }, []);

  // Update map features
  useEffect(() => {
    if (!map.current) return;

    // Clear old layers
    if (routeLayer.current) {
      map.current.removeLayer(routeLayer.current);
      routeLayer.current = null;
    }

    markers.current.forEach(marker => map.current.removeLayer(marker));
    markers.current = [];

    riskLayers.current.forEach(layer => map.current.removeLayer(layer));
    riskLayers.current = [];

    // Draw route
    if (routeData?.geometry?.coordinates?.length > 1) {
      const latLngs = routeData.geometry.coordinates.map(coord => L.latLng(coord[1], coord[0]));
      routeLayer.current = L.polyline(latLngs, {
        color: '#3b82f6',
        weight: 4
      }).addTo(map.current);
    }

    // Draw source and destination markers
    if (sourceCoords?.length === 2) {
      const marker = L.marker([sourceCoords[1], sourceCoords[0]], {
        icon: L.divIcon({
          html: '<div style="background:#10B981;width:16px;height:16px;border-radius:50%;border:2px solid white"></div>'
        })
      }).addTo(map.current);
      markers.current.push(marker);
    }

    if (destCoords?.length === 2) {
      const marker = L.marker([destCoords[1], destCoords[0]], {
        icon: L.divIcon({
          html: '<div style="background:#EF4444;width:16px;height:16px;border-radius:50%;border:2px solid white"></div>'
        })
      }).addTo(map.current);
      markers.current.push(marker);
    }

    // Draw risk areas
    if (Array.isArray(riskAreas)) {
      riskAreas.forEach((area) => {
        if (Array.isArray(area.coordinates) && area.coordinates.length > 1) {
          // Polygon area
          const polygon = L.polygon(
            area.coordinates.map(coord => [coord[1], coord[0]]),
            {
              color: area.color || '#ff0000',
              fillColor: area.color || '#ff0000',
              fillOpacity: 0.5,
              weight: 2
            }
          ).addTo(map.current);

          if (area.label) polygon.bindPopup(area.label);
          riskLayers.current.push(polygon);

        } else if (
          Array.isArray(area.coordinates) &&
          area.coordinates.length === 1 &&
          Array.isArray(area.coordinates[0])
        ) {
          // Single point as circle
          const circle = L.circle([area.coordinates[0][1], area.coordinates[0][0]], {
            radius: 300,
            color: area.color || '#ff0000',
            fillColor: area.color || '#ff0000',
            fillOpacity: 0.4
          }).addTo(map.current);

          if (area.label) circle.bindPopup(area.label);
          riskLayers.current.push(circle);
        }
      });
    }

    // Fit view
    const featureGroup = new L.FeatureGroup([
      ...(routeLayer.current ? [routeLayer.current] : []),
      ...markers.current,
      ...riskLayers.current
    ]);

    if (featureGroup.getLayers().length > 0) {
      map.current.fitBounds(featureGroup.getBounds(), {
        padding: [50, 50],
        maxZoom: 15
      });
    } else {
      map.current.setView([0, 0], 1);
    }
  }, [sourceCoords, destCoords, routeData, riskAreas]);

  return (
    <div
      ref={mapContainer}
      style={{
        width: '100%',
        height: '400px',
        borderRadius: '8px',
        overflow: 'hidden'
      }}
    />
  );
};

MapComponent.defaultProps = {
  riskAreas: []
};

export default MapComponent;