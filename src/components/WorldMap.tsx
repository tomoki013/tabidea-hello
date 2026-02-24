"use client";

import React, { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";

interface City {
  name: string;
  coordinates: [number, number];
  type: "visited" | "next";
}

const cities: City[] = [
  // Visited
  { name: "バンコク", coordinates: [100.5018, 13.7563], type: "visited" },
  { name: "ハノイ", coordinates: [105.8342, 21.0278], type: "visited" },
  { name: "ニューデリー", coordinates: [77.2090, 28.6139], type: "visited" },
  { name: "アグラ", coordinates: [78.0081, 27.1767], type: "visited" },
  { name: "ジャイプル", coordinates: [75.7873, 26.9124], type: "visited" },
  { name: "バラナシ", coordinates: [82.9739, 25.3176], type: "visited" },
  { name: "仁川", coordinates: [126.7052, 37.4563], type: "visited" },
  { name: "パリ", coordinates: [2.3522, 48.8566], type: "visited" },
  { name: "バルセロナ", coordinates: [2.1686, 41.3874], type: "visited" },
  { name: "マドリード", coordinates: [-3.7038, 40.4168], type: "visited" },
  { name: "トレド", coordinates: [-4.0273, 39.8628], type: "visited" },
  { name: "ブリュッセル", coordinates: [4.3517, 50.8503], type: "visited" },
  { name: "イスタンブール", coordinates: [28.9784, 41.0082], type: "visited" },
  { name: "カッパドキア", coordinates: [34.8289, 38.6431], type: "visited" },
  { name: "カイロ", coordinates: [31.2357, 30.0444], type: "visited" },
  { name: "アスワン", coordinates: [32.8998, 24.0889], type: "visited" },
  { name: "アブシンベル", coordinates: [31.6256, 22.3370], type: "visited" },
  { name: "アテネ", coordinates: [23.7275, 37.9838], type: "visited" },
  { name: "ピレウス", coordinates: [23.6407, 37.9430], type: "visited" },
  { name: "サントリーニ島", coordinates: [25.4615, 36.3932], type: "visited" },
  { name: "上海", coordinates: [121.4737, 31.2304], type: "visited" },
  // Next
  { name: "クアラルンプール", coordinates: [101.6869, 3.1390], type: "next" },
  { name: "シンガポール", coordinates: [103.8198, 1.3521], type: "next" },
  { name: "バリ島", coordinates: [115.1889, -8.4095], type: "next" },
  { name: "ジョグジャカルタ", coordinates: [110.3695, -7.7956], type: "next" },
];

const mapPalette = {
  land: "#f8d9c0",
  landHover: "#efc5a1",
  visited: "#2f8f83",
  visitedHover: "#1f7169",
  next: "#ff9f6a",
  nextHover: "#de7647",
  pulse: "#ffd5b0",
  frame: "#fff8f0",
  frameBorder: "#f0cab0",
  hintBg: "rgba(255, 248, 240, 0.9)",
  hintText: "#7b6a5d",
  tooltipBg: "rgba(27, 46, 72, 0.92)",
  tooltipText: "#fff6eb",
};

export default function WorldMap() {
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<{ visible: boolean; x: number; y: number; text: string }>({
    visible: false,
    x: 0,
    y: 0,
    text: "",
  });

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = width * 0.55; 

    const svg = d3.select(svgRef.current)
      .attr("width", width)
      .attr("height", height)
      .attr("viewBox", `0 0 ${width} ${height}`)
      .style("width", "100%")
      .style("height", "auto");

    svg.selectAll("*").remove();

    const projection = d3.geoNaturalEarth1()
      .scale(width / 5.5)
      .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    const g = svg.append("g");

    const zoom = d3.zoom<SVGSVGElement, unknown>()
      .scaleExtent([1, 8])
      .translateExtent([[0, 0], [width, height]])
      .on("zoom", (event) => {
        g.attr("transform", event.transform.toString());
      });

    svg.call(zoom);

    // Fetch data
    d3.json("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json").then((data: unknown) => {
      // Cast data safely to avoid 'any'
      const world = data as { objects: { countries: unknown } };
      const countries = topojson.feature(data as never, world.objects.countries as never);

      g.append("g")
        .selectAll("path")
        .data((countries as unknown as { features: unknown[] }).features)
        .join("path")
        .attr("d", (d: unknown) => path(d as d3.GeoPermissibleObjects))
        .attr("fill", mapPalette.land)
        .attr("stroke", "#ffffff")
        .attr("stroke-width", 0.5)
        .style("cursor", "crosshair")
        .on("mouseenter", function() {
          d3.select(this).transition().duration(200).attr("fill", mapPalette.landHover);
        })
        .on("mouseleave", function() {
          d3.select(this).transition().duration(200).attr("fill", mapPalette.land);
        });

      // Plot cities
      const cityGroups = g.selectAll(".city")
        .data(cities)
        .join("g")
        .attr("class", "city")
        .attr("transform", d => {
          const coords = projection(d.coordinates);
          if (coords) return `translate(${coords[0]},${coords[1]})`;
          return "";
        });

      // Visited dots
      cityGroups.filter(d => d.type === "visited")
        .append("circle")
        .attr("r", 3.5)
        .attr("fill", mapPalette.visited)
        .attr("stroke", "#fff")
        .attr("stroke-width", 0.5)
        .style("cursor", "pointer")
        .on("mouseenter", function() {
          d3.select(this).transition().duration(200).attr("r", 6).attr("fill", mapPalette.visitedHover);
        })
        .on("mouseleave", function() {
          d3.select(this).transition().duration(200).attr("r", 3.5).attr("fill", mapPalette.visited);
        });

      // Next destination dots (with pulse)
      const nextGroup = cityGroups.filter(d => d.type === "next");
      
      nextGroup.append("circle")
        .attr("r", 4.5)
        .attr("fill", mapPalette.next)
        .attr("stroke", "#fff")
        .attr("stroke-width", 1)
        .style("cursor", "pointer")
        .on("mouseenter", function() {
          d3.select(this).transition().duration(200).attr("r", 7).attr("fill", mapPalette.nextHover);
        })
        .on("mouseleave", function() {
          d3.select(this).transition().duration(200).attr("r", 4.5).attr("fill", mapPalette.next);
        });

      // Pulse animation
      function pulse() {
        nextGroup.selectAll(".pulse")
          .data(d => [d])
          .join("circle")
          .attr("class", "pulse")
          .attr("r", 4.5)
          .attr("fill", "none")
          .attr("stroke", mapPalette.pulse)
          .attr("stroke-width", 2)
          .style("opacity", 1)
          .transition()
          .duration(1500)
          .attr("r", 14)
          .style("opacity", 0)
          .on("end", pulse);
      }
      pulse();

      cityGroups
        .on("mouseenter", (event: MouseEvent, d: unknown) => {
          const city = d as City;
          setTooltip({
            visible: true,
            x: event.clientX + 10,
            y: event.clientY - 20,
            text: city.name,
          });
        })
        .on("mousemove", (event: MouseEvent) => {
          setTooltip(prev => ({
            ...prev,
            x: event.clientX + 10,
            y: event.clientY - 20,
          }));
        })
        .on("mouseleave", () => {
          setTooltip(prev => ({ ...prev, visible: false }));
        });

    });

    const resizeObserver = new ResizeObserver(() => {
      if (containerRef.current) {
        const newWidth = containerRef.current.clientWidth;
        const newHeight = newWidth * 0.55;
        svg.attr("width", newWidth).attr("height", newHeight).attr("viewBox", `0 0 ${newWidth} ${newHeight}`);
        projection.scale(newWidth / 5.5).translate([newWidth / 2, newHeight / 2]);
        g.selectAll("path").attr("d", (d: unknown) => path(d as d3.GeoPermissibleObjects));
        g.selectAll(".city").attr("transform", (d) => {
          const typedD = d as City;
          const coords = projection(typedD.coordinates);
          if (coords) return `translate(${coords[0]},${coords[1]})`;
          return "";
        });
      }
    });

    resizeObserver.observe(containerRef.current);

    return () => {
      resizeObserver.disconnect();
      svg.selectAll("*").remove();
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full relative">
      <div
        className="absolute top-4 right-4 z-10 pointer-events-none rounded border px-2 py-1 font-mono text-[10px] backdrop-blur shadow-sm"
        style={{
          backgroundColor: mapPalette.hintBg,
          borderColor: mapPalette.frameBorder,
          color: mapPalette.hintText,
        }}
      >
        Scroll to Zoom / Drag to Pan
      </div>
      <svg 
        ref={svgRef} 
        className="h-auto w-full cursor-grab rounded-2xl border active:cursor-grabbing shadow-inner"
        style={{
          backgroundColor: mapPalette.frame,
          borderColor: mapPalette.frameBorder,
        }}
      />
      
      {/* Tooltip Overlay */}
      {tooltip.visible && (
        <div 
          className="fixed z-50 pointer-events-none -translate-y-full rounded-md px-2.5 py-1.5 text-xs shadow-lg backdrop-blur-sm transition-opacity duration-150"
          style={{
            backgroundColor: mapPalette.tooltipBg,
            color: mapPalette.tooltipText,
            left: tooltip.x,
            top: tooltip.y,
          }}
        >
          {tooltip.text}
        </div>
      )}
    </div>
  );
}
