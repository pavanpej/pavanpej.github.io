// Public browser key: restrict allowed referrers in CARTO.
const cartoApiKey = import.meta.env.PUBLIC_CARTO_API_KEY?.trim() || ""

// Map configuration for USA travel map
export const MAP_CONFIG = {
  // USA bounds: the initial view, and the limit for panning
  bounds: {
    southwest: [22.396308, -127.0], // Southwest (slightly expanded)
    northeast: [51.384358, -64.93457], // Northeast (slightly expanded)
  },

  // Map zoom settings
  zoom: {
    min: 2,
    // Fractional steps let the initial view fit the whole country at any width
    snap: 0.25,
    max: 8,
  },

  // Tile layer configuration
  tileLayer: {
    url: `https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png?key=${encodeURIComponent(cartoApiKey)}`,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },

  // Marker configuration
  marker: {
    size: 16,
    borderWidth: 2,
    shadow: "0 2px 4px rgba(0,0,0,0.3)",
  },
}

// Helper function to create map bounds
export const createMapBounds = L => {
  return L.latLngBounds(
    MAP_CONFIG.bounds.southwest,
    MAP_CONFIG.bounds.northeast,
  )
}
