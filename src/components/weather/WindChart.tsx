import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { WindData } from "@/lib/weatherData";
import { useTheme } from "@/contexts/ThemeContext";

interface WindChartProps {
  data: WindData;
}

export function WindChart({ data }: WindChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!svgRef.current) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const width = svgRef.current.clientWidth;
    const height = 300;
    const radius = Math.min(width, height) / 2 - 40;
    const centerX = width / 2;
    const centerY = height / 2;

    // Colors
    const primaryColor = theme === "dark" ? "hsl(199, 89%, 55%)" : "hsl(199, 89%, 48%)";
    const accentColor = theme === "dark" ? "hsl(32, 95%, 60%)" : "hsl(32, 95%, 55%)";
    const gridColor = theme === "dark" ? "hsl(217, 33%, 25%)" : "hsl(214, 32%, 91%)";
    const textColor = theme === "dark" ? "hsl(215, 20%, 65%)" : "hsl(215, 16%, 47%)";

    const g = svg.append("g").attr("transform", `translate(${centerX},${centerY})`);

    // Radial gradient
    const gradient = svg
      .append("defs")
      .append("radialGradient")
      .attr("id", "windGradient");

    gradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", primaryColor)
      .attr("stop-opacity", 0.3);

    gradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", primaryColor)
      .attr("stop-opacity", 0.05);

    // Background circle
    g.append("circle")
      .attr("r", radius)
      .attr("fill", "url(#windGradient)")
      .attr("stroke", gridColor)
      .attr("stroke-width", 2);

    // Concentric circles
    const circles = [0.25, 0.5, 0.75, 1];
    circles.forEach((ratio) => {
      g.append("circle")
        .attr("r", radius * ratio)
        .attr("fill", "none")
        .attr("stroke", gridColor)
        .attr("stroke-width", 1)
        .attr("stroke-dasharray", "4,4")
        .attr("opacity", 0.5);
    });

    // Cardinal directions
    const directions = [
      { label: "N", angle: 0 },
      { label: "NE", angle: 45 },
      { label: "E", angle: 90 },
      { label: "SE", angle: 135 },
      { label: "S", angle: 180 },
      { label: "SW", angle: 225 },
      { label: "W", angle: 270 },
      { label: "NW", angle: 315 },
    ];

    directions.forEach(({ label, angle }) => {
      const radians = (angle - 90) * (Math.PI / 180);
      const x = Math.cos(radians) * (radius + 20);
      const y = Math.sin(radians) * (radius + 20);

      g.append("text")
        .attr("x", x)
        .attr("y", y)
        .attr("text-anchor", "middle")
        .attr("dominant-baseline", "middle")
        .attr("fill", textColor)
        .attr("font-size", label.length === 1 ? "14px" : "11px")
        .attr("font-weight", label.length === 1 ? "600" : "400")
        .text(label);

      // Direction lines
      g.append("line")
        .attr("x1", 0)
        .attr("y1", 0)
        .attr("x2", Math.cos(radians) * radius)
        .attr("y2", Math.sin(radians) * radius)
        .attr("stroke", gridColor)
        .attr("stroke-width", 1)
        .attr("opacity", 0.3);
    });

    // Wind data points
    const maxSpeed = Math.max(...data.hourlyWind.map((d) => d.speed));
    const speedScale = d3.scaleLinear().domain([0, maxSpeed]).range([0, radius]);

    // Area path for wind data
    const areaGenerator = d3
      .areaRadial<{ hour: string; speed: number; direction: number }>()
      .angle((d) => (d.direction - 90) * (Math.PI / 180))
      .innerRadius(0)
      .outerRadius((d) => speedScale(d.speed))
      .curve(d3.curveCardinalClosed);

    g.append("path")
      .datum(data.hourlyWind)
      .attr("d", areaGenerator)
      .attr("fill", primaryColor)
      .attr("fill-opacity", 0.3)
      .attr("stroke", primaryColor)
      .attr("stroke-width", 2)
      .attr("opacity", 0)
      .transition()
      .duration(1000)
      .attr("opacity", 1);

    // Wind direction arrow
    const arrowAngle = (data.direction - 90) * (Math.PI / 180);
    const arrowLength = speedScale(data.speed);

    const arrow = g.append("g").attr("opacity", 0);

    arrow
      .append("line")
      .attr("x1", 0)
      .attr("y1", 0)
      .attr("x2", Math.cos(arrowAngle) * arrowLength)
      .attr("y2", Math.sin(arrowAngle) * arrowLength)
      .attr("stroke", accentColor)
      .attr("stroke-width", 4)
      .attr("stroke-linecap", "round");

    // Arrow head
    const arrowHeadSize = 15;
    const arrowTip = {
      x: Math.cos(arrowAngle) * arrowLength,
      y: Math.sin(arrowAngle) * arrowLength,
    };

    arrow
      .append("polygon")
      .attr("points", [
        [arrowTip.x, arrowTip.y],
        [
          arrowTip.x - arrowHeadSize * Math.cos(arrowAngle - Math.PI / 6),
          arrowTip.y - arrowHeadSize * Math.sin(arrowAngle - Math.PI / 6),
        ],
        [
          arrowTip.x - arrowHeadSize * Math.cos(arrowAngle + Math.PI / 6),
          arrowTip.y - arrowHeadSize * Math.sin(arrowAngle + Math.PI / 6),
        ],
      ].map((p) => p.join(",")).join(" "))
      .attr("fill", accentColor);

    arrow
      .transition()
      .delay(500)
      .duration(800)
      .attr("opacity", 1);

    // Center info
    const centerGroup = g.append("g").attr("opacity", 0);

    centerGroup
      .append("text")
      .attr("text-anchor", "middle")
      .attr("y", -10)
      .attr("fill", theme === "dark" ? "hsl(210, 40%, 98%)" : "hsl(222, 47%, 11%)")
      .attr("font-size", "28px")
      .attr("font-weight", "700")
      .text(`${data.speed}`);

    centerGroup
      .append("text")
      .attr("text-anchor", "middle")
      .attr("y", 15)
      .attr("fill", textColor)
      .attr("font-size", "14px")
      .text("km/h");

    centerGroup
      .transition()
      .delay(800)
      .duration(500)
      .attr("opacity", 1);
  }, [data, theme]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-[300px]"
      preserveAspectRatio="xMidYMid meet"
    />
  );
}
