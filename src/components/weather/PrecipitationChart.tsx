import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { PrecipitationData } from "@/lib/weatherData";
import { useTheme } from "@/contexts/ThemeContext";

interface PrecipitationChartProps {
  data: PrecipitationData[];
}

export function PrecipitationChart({ data }: PrecipitationChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 320 - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Colors based on theme
    const rainfallColor = theme === "dark" ? "hsl(199, 89%, 55%)" : "hsl(199, 89%, 48%)";
    const snowfallColor = theme === "dark" ? "hsl(199, 89%, 75%)" : "hsl(199, 89%, 70%)";
    const gridColor = theme === "dark" ? "hsl(217, 33%, 25%)" : "hsl(214, 32%, 91%)";
    const textColor = theme === "dark" ? "hsl(215, 20%, 65%)" : "hsl(215, 16%, 47%)";

    // Scales
    const x0 = d3
      .scaleBand()
      .domain(data.map((d) => d.month))
      .range([0, width])
      .padding(0.3);

    const x1 = d3
      .scaleBand()
      .domain(["rainfall", "snowfall"])
      .range([0, x0.bandwidth()])
      .padding(0.1);

    const maxValue = Math.max(
      ...data.map((d) => Math.max(d.rainfall, d.snowfall))
    );

    const y = d3.scaleLinear().domain([0, maxValue + 10]).range([height, 0]);

    // Grid lines
    g.append("g")
      .attr("class", "grid")
      .selectAll("line")
      .data(y.ticks(5))
      .enter()
      .append("line")
      .attr("x1", 0)
      .attr("x2", width)
      .attr("y1", (d) => y(d))
      .attr("y2", (d) => y(d))
      .attr("stroke", gridColor)
      .attr("stroke-dasharray", "3,3")
      .attr("opacity", 0.5);

    // Bars
    const barGroups = g
      .selectAll(".bar-group")
      .data(data)
      .enter()
      .append("g")
      .attr("class", "bar-group")
      .attr("transform", (d) => `translate(${x0(d.month)},0)`);

    // Rainfall bars
    barGroups
      .append("rect")
      .attr("x", x1("rainfall")!)
      .attr("width", x1.bandwidth())
      .attr("y", height)
      .attr("height", 0)
      .attr("fill", rainfallColor)
      .attr("rx", 4)
      .transition()
      .duration(800)
      .delay((_, i) => i * 50)
      .attr("y", (d) => y(d.rainfall))
      .attr("height", (d) => height - y(d.rainfall));

    // Snowfall bars
    barGroups
      .append("rect")
      .attr("x", x1("snowfall")!)
      .attr("width", x1.bandwidth())
      .attr("y", height)
      .attr("height", 0)
      .attr("fill", snowfallColor)
      .attr("rx", 4)
      .transition()
      .duration(800)
      .delay((_, i) => i * 50 + 200)
      .attr("y", (d) => y(d.snowfall))
      .attr("height", (d) => height - y(d.snowfall));

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x0))
      .selectAll("text")
      .attr("fill", textColor)
      .attr("font-size", "12px");

    g.select(".domain").attr("stroke", gridColor);
    g.selectAll(".tick line").attr("stroke", gridColor);

    // Y Axis
    g.append("g")
      .call(
        d3.axisLeft(y).ticks(5).tickFormat((d) => `${d}mm`)
      )
      .selectAll("text")
      .attr("fill", textColor)
      .attr("font-size", "12px");

    // Legend
    const legend = g
      .append("g")
      .attr("transform", `translate(${width - 120}, -10)`);

    legend
      .append("rect")
      .attr("width", 12)
      .attr("height", 12)
      .attr("fill", rainfallColor)
      .attr("rx", 2);

    legend
      .append("text")
      .attr("x", 18)
      .attr("y", 10)
      .attr("fill", textColor)
      .attr("font-size", "12px")
      .text("Rainfall");

    legend
      .append("rect")
      .attr("x", 70)
      .attr("width", 12)
      .attr("height", 12)
      .attr("fill", snowfallColor)
      .attr("rx", 2);

    legend
      .append("text")
      .attr("x", 88)
      .attr("y", 10)
      .attr("fill", textColor)
      .attr("font-size", "12px")
      .text("Snow");
  }, [data, theme]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-[320px]"
      preserveAspectRatio="xMidYMid meet"
    />
  );
}
