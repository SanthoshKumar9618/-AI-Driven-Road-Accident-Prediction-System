import React, { useEffect, useRef, useState, useCallback } from 'react';
import { APIProvider, Map, AdvancedMarkerElement } from '@vis.gl/react-google-maps';
import PropTypes from 'prop-types';

// IMPORTANT: Replace with your actual Google Maps API Key
const Maps_API_KEY = 'YOUR_Maps_API_KEY';

// --- Debugging Flag ---
const DEBUG_MAP_COMPONENT = true;

const MapComponent = ({ sourceCoords, destCoords, routeData }) => {
  const mapRef = useRef(null); // Ref to hold the Google Map instance
  const [mapError, setMapError] = useState(null);
  const [mapInstance, setMapInstance] = useState(null); // State to hold the map instance after it loads

  // Helper for consistent logging
  const log = (message, ...args) => {
    if (DEBUG_MAP_COMPONENT) {
      console.log(`[GoogleMapComponent] ${message}`, ...args);
    }
  };
  const error = (message, ...args) => {
    console.error(`[GoogleMapComponent ERROR] ${message}`, ...args);
  };
  const warn = (message, ...args) => {
    console.warn(`[GoogleMapComponent WARNING] ${message}`, ...args);
  };

  // Strict coordinate validation (for [lng, lat] from props)
  const isValidCoordinate = (coord) => {
    try {
      if (!Array.isArray(coord) || coord.length !== 2) {
        log("Invalid coordinate format (not array[2]):", coord);
        return false;
      }
      const [lng, lat] = coord.map(Number);
      const isValid = !isNaN(lng) && !isNaN(lat) &&
                      isFinite(lng) && isFinite(lat) &&
                      lng >= -180 && lng <= 180 &&
                      lat >= -90 && lat <= 90;
      if (!isValid) {
        log("Coordinate values out of range, NaN, or Infinity:", coord);
      }
      return isValid;
    } catch (e) {
      error("Error during coordinate validation:", e, coord);
      return false;
    }
  };

  // Convert [lng, lat] to {lat, lng} for Google Maps
  const toLatLngLiteral = (coord) => {
    if (!isValidCoordinate(coord)) {
      return null;
    }
    return { lat: coord[1], lng: coord[0] };
  };

  // Calculate safe view parameters (using Google Maps {lat, lng} format)
  const getSafeViewParams = useCallback(() => {
    const validSource = isValidCoordinate(sourceCoords);
    const validDest = isValidCoordinate(destCoords);

    let center = { lat: 0, lng: 0 };
    let zoom = 1;

    let targetPoints = [];
    if (validSource) targetPoints.push(toLatLngLiteral(sourceCoords));
    if (validDest) targetPoints.push(toLatLngLiteral(destCoords));

    if (targetPoints.length === 2) {
      // Calculate center between two points
      center = {
        lat: (targetPoints[0].lat + targetPoints[1].lat) / 2,
        lng: (targetPoints[0].lng + targetPoints[1].lng) / 2
      };

      // Ensure calculated center is valid
      if (isNaN(center.lat) || isNaN(center.lng) || !isFinite(center.lat) || !isFinite(center.lng)) {
        warn("Calculated center is NaN or Infinity, falling back.");
        center = targetPoints[0] || targetPoints[1] || { lat: 0, lng: 0 };
      }

      // Calculate approximate distance for zoom
      const dx = Math.abs(targetPoints[0].lng - targetPoints[1].lng);
      const dy = Math.abs(targetPoints[0].lat - targetPoints[1].lat);
      const distance = Math.sqrt(dx * dx + dy * dy);

      const clampedDistance = Math.max(0.001, distance * 50);
      zoom = Math.max(0, Math.min(22, 14 - Math.log2(clampedDistance)));

      if (isNaN(zoom) || !isFinite(zoom) || zoom < 0 || zoom > 22) {
        warn("Calculated zoom is NaN/Infinity or out of range, falling back to 12.");
        zoom = 12;
      }
    } else if (targetPoints.length === 1) {
      center = targetPoints[0];
      zoom = 12; // Moderate zoom for a single point
    } else {
      // No valid points, use default [0,0] and zoom 1
      log("No valid source or destination coordinates, using default map view.");
    }

    // Final sanity checks
    if (isNaN(center.lat) || isNaN(center.lng) || !isFinite(center.lat) || !isFinite(center.lng) || center.lng < -180 || center.lng > 180 || center.lat < -90 || center.lat > 90) {
        error("Final fallback center coordinates are invalid, resetting to [0,0]");
        center = { lat: 0, lng: 0 };
    }
    if (isNaN(zoom) || !isFinite(zoom) || zoom < 0 || zoom > 22) {
        error("Final fallback zoom is invalid, resetting to 1");
        zoom = 1;
    }

    return { center, zoom };
  }, [sourceCoords, destCoords]); // Recalculate if source/dest change

  // Callback when the Google Map instance is loaded
  const onMapLoad = useCallback((map) => {
    log("Google Map instance loaded.", map);
    setMapInstance(map); // Store map instance in state
  }, []);

  // Effect to update map view and add elements
  useEffect(() => {
    if (!mapInstance) {
      log("Google Map instance not yet available, skipping view update.");
      return;
    }

    log("Updating Google Map view and elements...");

    try {
      const { center, zoom } = getSafeViewParams();
      log("Applying map view:", { center, zoom });

      // Use setCenter and setZoom for dynamic updates
      // These methods are less likely to cause "bounds not valid" errors
      // than `fitBounds` when dealing with dynamically changing coordinates.
      mapInstance.setCenter(center);
      mapInstance.setZoom(zoom);

      // --- Add Route (Polyline) ---
      // Google Maps uses LatLng objects or literals for paths
      if (routeData?.geometry?.coordinates?.length > 1) {
        const path = routeData.geometry.coordinates.map(coord => toLatLngLiteral(coord)).filter(Boolean);
        if (path.length > 1) {
          log("Adding route polyline.");
          // To clear previous polylines, you'd typically manage them via state
          // or create/destroy them more explicitly. For simplicity here,
          // we're assuming previous layers are cleared implicitly by re-rendering.
          // In a real app, you might want a `useState` for polylines and markers.
          new window.google.maps.Polyline({
            path: path,
            geodesic: true,
            strokeColor: '#3b82f6',
            strokeOpacity: 1.0,
            strokeWeight: 4,
            map: mapInstance, // Attach to the current map instance
          });
        } else {
            log("Route path has insufficient valid coordinates for polyline.");
        }
      } else {
        log("No valid route data to add.");
      }

    } catch (err) {
      error('General Google Map update error:', err);
      setMapError('Failed to update map features: ' + (err.message || 'Unknown error'));
    }
  }, [mapInstance, sourceCoords, destCoords, routeData, getSafeViewParams]); // Depend on mapInstance and data props

  if (mapError) {
    return <div className="map-error" style={{ color: 'red', padding: '20px', textAlign: 'center' }}>{mapError}</div>;
  }

  return (
    <div style={{ width: '100%', height: '100%', minHeight: '400px', position: 'relative' }}>
      <APIProvider apiKey={Maps_API_KEY} onLoad={() => log('Google Maps API script loaded.')}>
        <Map
          ref={mapRef} // Pass ref to Map component (optional, mapInstance state is more direct)
          defaultCenter={{ lat: 0, lng: 0 }} // Initial center before props are applied
          defaultZoom={1} // Initial zoom
          mapId={"YOUR_MAP_ID"} // Recommended for custom styling or advanced features (optional but good practice)
          onLoad={onMapLoad} // Callback when the map instance is ready
          gestureHandling={"greedy"} // Smoother interaction
        >
          {/* Render Advanced Markers */}
          {isValidCoordinate(sourceCoords) && (
            <AdvancedMarkerElement
              position={toLatLngLiteral(sourceCoords)}
              title="Source"
              // Add custom content for marker if needed
            />
          )}
          {isValidCoordinate(destCoords) && (
            <AdvancedMarkerElement
              position={toLatLngLiteral(destCoords)}
              title="Destination"
              // Add custom content for marker if needed
            />
          )}
          {/* Note: Polylines are added Imperatively in useEffect for simplicity.
              For more complex scenarios, you might want to create a dedicated
              `Polyline` React component similar to `AdvancedMarkerElement`. */}
        </Map>
      </APIProvider>
    </div>
  );
};

MapComponent.propTypes = {
  sourceCoords: PropTypes.arrayOf(PropTypes.number), // Expected [lng, lat]
  destCoords: PropTypes.arrayOf(PropTypes.number),   // Expected [lng, lat]
  routeData: PropTypes.object // GeoJSON LineString
};

export default MapComponent;