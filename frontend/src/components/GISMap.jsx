import { useEffect, useRef } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { MapboxOverlay } from "@deck.gl/mapbox";
import { PolygonLayer, TextLayer } from "@deck.gl/layers";

function GISMap() {
  const mapContainer = useRef(null);

  useEffect(() => {
    mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainer.current,
      style: "mapbox://styles/mapbox/dark-v11",
      center: [78.4825, 17.3795],
      zoom: 14,
    });

    const overlay = new MapboxOverlay({
      interleaved: true,
      layers: [],
    });

    map.addControl(overlay);
    map.addControl(new mapboxgl.NavigationControl(), "top-right");

    let active = true;

    fetch("http://127.0.0.1:8000/heatmap")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load heatmap data");
        }
        return response.json();
      })
      .then((heatmapData) => {
        if (!active) return;

        const fields = new PolygonLayer({
          id: "farm-fields",
          data: heatmapData,
          getPolygon: (d) => d.polygon,
          getFillColor: (d) => {
            if (d.risk >= 0.8) return [230, 55, 55, 210];
            if (d.risk >= 0.5) return [245, 180, 50, 190];
            return [55, 160, 105, 190];
          },
          getLineColor: [220, 240, 225, 255],
          lineWidthMinPixels: 2,
          stroked: true,
          filled: true,
          pickable: true,
        });

        const labels = new TextLayer({
          id: "field-labels",
          data: heatmapData,
          getPosition: (d) => [
            (d.polygon[0][0] + d.polygon[2][0]) / 2,
            (d.polygon[0][1] + d.polygon[2][1]) / 2,
          ],
          getText: (d) => `${d.field}\n${d.crop}`,
          getSize: 14,
          getColor: [255, 255, 255, 255],
          getTextAnchor: "middle",
          getAlignmentBaseline: "center",
          fontFamily: "Arial",
          fontWeight: "bold",
          billboard: true,
          pickable: false,
        });

        overlay.setProps({
          layers: [fields, labels],
        });
      })
      .catch((error) => {
        console.error("Heatmap API error:", error);
      });

    return () => {
      active = false;
      map.removeControl(overlay);
      map.remove();
    };
  }, []);

  return (
    <div
      ref={mapContainer}
      style={{
        height: "480px",
        width: "100%",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    />
  );
}

export default GISMap;