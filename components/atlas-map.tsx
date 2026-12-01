"use client";

import { useEffect, useRef } from "react";
import { AttributionControl, LngLatBounds, Map as MapLibreMap, Marker, NavigationControl, type StyleSpecification } from "maplibre-gl";
import { categories, type Project } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

type Props = {
  projects: Project[];
  selectedId?: string | null;
  onOpen?: (project: Project) => void;
  detail?: boolean;
  className?: string;
};

const mapStyle: StyleSpecification = {
  version: 8,
  sources: {
    carto: {
      type: "raster",
      tiles: ["https://basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png"],
      tileSize: 256,
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors, © <a href="https://carto.com/attributions">CARTO</a>',
    },
  },
  layers: [{ id: "base", type: "raster", source: "carto" }],
};

export function AtlasMap({ projects, selectedId, onOpen, detail = false, className }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapLibreMap | null>(null);
  const markersRef = useRef<Marker[]>([]);
  const onOpenRef = useRef(onOpen);
  onOpenRef.current = onOpen;

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const first = projects[0];
    const map = new MapLibreMap({
      container: containerRef.current,
      style: mapStyle,
      center: detail && first ? first.coordinates : [111.4, -4.9],
      zoom: detail ? 10.5 : 4.5,
      pitch: detail && first?.kind === "concept" ? 58 : 0,
      bearing: detail && first?.kind === "concept" ? -24 : 0,
      minZoom: detail ? 7 : 3.5,
      maxZoom: 15,
      attributionControl: false,
    });
    mapRef.current = map;
    map.addControl(new AttributionControl({ compact: true }), "bottom-left");
    map.addControl(new NavigationControl({ showCompass: false }), "bottom-right");

    if (!detail && projects.length > 1) {
      const bounds = new LngLatBounds();
      projects.forEach((project) => bounds.extend(project.coordinates));
      map.fitBounds(bounds, { padding: 54, maxZoom: 5.4, duration: 0 });
    }

    if (detail && first?.kind === "spatial") {
      map.on("load", () => {
        const [lng, lat] = first.coordinates;
        map.addSource("illustrative-route", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: [{
              type: "Feature",
              properties: {},
              geometry: { type: "LineString", coordinates: [[lng - 0.045, lat + 0.026], [lng - 0.021, lat + 0.012], [lng, lat], [lng + 0.027, lat - 0.012], [lng + 0.049, lat - 0.031]] },
            }],
          },
        });
        map.addLayer({ id: "route-glow", type: "line", source: "illustrative-route", paint: { "line-color": "#8c2945", "line-width": 12, "line-opacity": 0.15 } });
        map.addLayer({ id: "route", type: "line", source: "illustrative-route", paint: { "line-color": "#8c2945", "line-width": 4, "line-dasharray": [1.5, 1] } });
      });
    }

    if (detail && first?.kind === "concept") {
      map.on("load", () => {
        const [lng, lat] = first.coordinates;
        const blocks = [
          [-0.009, 0.004, 40], [-0.003, 0.006, 55], [0.005, 0.003, 35],
          [-0.006, -0.004, 70], [0.002, -0.004, 48], [0.009, -0.005, 62],
        ];
        map.addSource("concept-blocks", {
          type: "geojson",
          data: {
            type: "FeatureCollection",
            features: blocks.map(([dx, dy, height]) => ({
              type: "Feature" as const,
              properties: { height },
              geometry: {
                type: "Polygon" as const,
                coordinates: [[
                  [lng + dx - 0.0015, lat + dy - 0.001],
                  [lng + dx + 0.0015, lat + dy - 0.001],
                  [lng + dx + 0.0015, lat + dy + 0.001],
                  [lng + dx - 0.0015, lat + dy + 0.001],
                  [lng + dx - 0.0015, lat + dy - 0.001],
                ]],
              },
            })),
          },
        });
        map.addLayer({ id: "concept-extrusions", type: "fill-extrusion", source: "concept-blocks", paint: { "fill-extrusion-color": "#8c2945", "fill-extrusion-height": ["get", "height"], "fill-extrusion-base": 0, "fill-extrusion-opacity": 0.78 } });
      });
    }

    return () => {
      markersRef.current.forEach((marker) => marker.remove());
      markersRef.current = [];
      map.remove();
      mapRef.current = null;
    };
    // The map itself is created once. Markers are updated by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [detail]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = projects.map((project) => {
      const color = categories.find((category) => category.id === project.category)?.color ?? "#8c2945";
      const markerButton = document.createElement("button");
      markerButton.type = "button";
      markerButton.className = `atlas-marker${selectedId === project.id ? " is-active" : ""}`;
      markerButton.style.setProperty("--marker-color", color);
      markerButton.setAttribute("aria-label", `Buka proyek ${project.title} di ${project.location}`);
      markerButton.innerHTML = '<span class="atlas-marker-core"></span>';
      markerButton.addEventListener("click", () => onOpenRef.current?.(project));
      return new Marker({ element: markerButton, anchor: "center" }).setLngLat(project.coordinates).addTo(map);
    });
  }, [projects, selectedId]);

  useEffect(() => {
    const project = projects.find((item) => item.id === selectedId);
    if (project && mapRef.current && !detail) {
      mapRef.current.flyTo({ center: project.coordinates, zoom: Math.max(mapRef.current.getZoom(), 5.8), duration: 650, essential: true });
    }
  }, [selectedId, projects, detail]);

  return <div ref={containerRef} className={cn("h-full w-full", className)} role="region" aria-label={detail ? "Peta layer proyek ilustratif" : "Atlas proyek interaktif"} />;
}
