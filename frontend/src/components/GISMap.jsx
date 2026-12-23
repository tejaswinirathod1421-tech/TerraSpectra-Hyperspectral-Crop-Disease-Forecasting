import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
function GISMap() {
  const mapContainer = useRef(null);
  const mapRef = useRef(null);
  const [mapReady, setMapReady] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
useEffect(() => {
  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

  const map = new mapboxgl.Map({
    container: mapContainer.current,
   style: "mapbox://styles/mapbox/satellite-streets-v12",
    center: [78.4825, 17.3795],
    zoom: 14,
  });

  mapRef.current = map;

  map.addControl(
    new mapboxgl.NavigationControl(),
    "top-right"
  );

  map.on("load", () => {
    setMapReady(true);
  });

  map.on("error", (event) => {
    console.error("Mapbox error:", event.error);
  });

  return () => {
    mapRef.current = null;
    map.remove();
  };
}, []);
  async function analyzeCube(event) {
    const file = event.target.files[0];
    if (!file) return;

    setLoading(true);
    setError("");
    setResult(null);

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/analyze-cube",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.detail || "Cube analysis failed");
      }

      setResult(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
  const map = mapRef.current;

  if (!result || !mapReady || !map) return;

  const size = 8;
  const smallCanvas = document.createElement("canvas");
  smallCanvas.width = size;
  smallCanvas.height = size;

  const smallCtx = smallCanvas.getContext("2d");
  const imageData = smallCtx.createImageData(size, size);

  const values = result.tiles.map(
    tile => tile.spectral_deviation
  );

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;

  result.tiles.forEach((tile, index) => {
    const intensity =
      (tile.spectral_deviation - min) / range;

    const pixel = index * 4;

     // Green for lower deviation, red for higher deviation
imageData.data[pixel] = Math.round(intensity * 220);
imageData.data[pixel + 1] = Math.round(180 * (1 - intensity));
imageData.data[pixel + 2] = 40;
imageData.data[pixel + 3] = 150;
  });

  smallCtx.putImageData(imageData, 0, 0);

  const smoothCanvas = document.createElement("canvas");
  smoothCanvas.width = 256;
  smoothCanvas.height = 256;

  const smoothCtx = smoothCanvas.getContext("2d");
  smoothCtx.imageSmoothingEnabled = true;
  smoothCtx.imageSmoothingQuality = "high";

  smoothCtx.drawImage(
    smallCanvas,
    0,
    0,
    256,
    256
  );

  const imageUrl = smoothCanvas.toDataURL();

  if (map.getLayer("spectral-overlay")) {
    map.removeLayer("spectral-overlay");
  }

  if (map.getSource("spectral-overlay")) {
    map.removeSource("spectral-overlay");
  }

  map.addSource("spectral-overlay", {
    type: "image",
    url: imageUrl,
    coordinates: [
      [78.4755, 17.3865],
      [78.4895, 17.3865],
      [78.4895, 17.3725],
      [78.4755, 17.3725],
    ],
  });

  map.addLayer({
    id: "spectral-overlay",
    type: "raster",
    source: "spectral-overlay",
    paint: {
      "raster-opacity": 0.7,
      "raster-fade-duration": 500,
    },
  });

}, [result, mapReady]);

  return (
    <div>
      <div style={{ padding: "15px", marginBottom: "15px" }}>
        <h3>Hyperspectral Cube Analysis</h3>

        <input
          type="file"
          accept=".npz"
          onChange={analyzeCube}
        />

        {loading && <p>Analyzing hyperspectral cube...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
         {result && (
  <div style={{
    padding: "15px",
    borderRadius: "12px",
    background: "#f0faf7"
  }}>
    <h3>Hyperspectral Analysis Report</h3>

    <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "12px",
      marginBottom: "20px"
    }}>
      <div>
        <h2>{result.tile_count}</h2>
        <p>Tiles Analyzed</p>
      </div>

      <div>
        <h2>
          {(result.tiles.reduce(
            (sum, tile) => sum + tile.spectral_deviation, 0
          ) / result.tiles.length).toFixed(5)}
        </h2>
        <p>Average Deviation</p>
      </div>

      <div>
        <h2>
          {Math.max(
            ...result.tiles.map(tile => tile.spectral_deviation)
          ).toFixed(5)}
        </h2>
        <p>Maximum Deviation</p>
      </div>
    </div>

    <h4>Spectral Deviation Visualization</h4>

    <p>
      Smooth blue-to-red overlay displayed on the satellite field map.
    </p>

    <p style={{ marginTop: "15px" }}>
      <strong>Analysis type:</strong> {result.analysis_type}
    </p>

    <p style={{ color: "#a15b20", fontSize: "13px" }}>
      {result.warning}
    </p>
  </div>
)}
      </div>

      <div
        ref={mapContainer}
        style={{
          height: "480px",
          width: "100%",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      />
    </div>
  );
}

export default GISMap;