import { useEffect, useRef } from "react";
import * as d3 from "d3";
import { HourlyForecast } from "@/lib/weatherData";
import { useTheme } from "@/contexts/ThemeContext";

interface TemperatureChartProps {
  data: HourlyForecast[];
}

export function TemperatureChart({ data }: TemperatureChartProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    if (!svgRef.current || !data.length) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = svgRef.current.clientWidth - margin.left - margin.right;
    const height = 280 - margin.top - margin.bottom;

    const g = svg
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    // Colors based on theme
    const primaryColor = theme === "dark" ? "hsl(199, 89%, 55%)" : "hsl(199, 89%, 48%)";
    const gridColor = theme === "dark" ? "hsl(217, 33%, 25%)" : "hsl(214, 32%, 91%)";
    const textColor = theme === "dark" ? "hsl(215, 20%, 65%)" : "hsl(215, 16%, 47%)";

    // Scales
    const x = d3
      .scalePoint()
      .domain(data.map((d) => d.hour))
      .range([0, width])
      .padding(0.5);

    const y = d3
      .scaleLinear()
      .domain([
        Math.min(...data.map((d) => d.temperature)) - 3,
        Math.max(...data.map((d) => d.temperature)) + 3,
      ])
      .range([height, 0]);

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

    // Area gradient
    const areaGradient = svg
      .append("defs")
      .append("linearGradient")
      .attr("id", "areaGradient")
      .attr("x1", "0%")
      .attr("y1", "0%")
      .attr("x2", "0%")
      .attr("y2", "100%");

    areaGradient
      .append("stop")
      .attr("offset", "0%")
      .attr("stop-color", primaryColor)
      .attr("stop-opacity", 0.4);

    areaGradient
      .append("stop")
      .attr("offset", "100%")
      .attr("stop-color", primaryColor)
      .attr("stop-opacity", 0);

    // Area
    const area = d3
      .area<HourlyForecast>()
      .x((d) => x(d.hour)!)
      .y0(height)
      .y1((d) => y(d.temperature))
      .curve(d3.curveMonotoneX);

    g.append("path")
      .datum(data)
      .attr("fill", "url(#areaGradient)")
      .attr("d", area)
      .attr("opacity", 0)
      .transition()
      .duration(1000)
      .attr("opacity", 1);

    // Line
    const line = d3
      .line<HourlyForecast>()
      .x((d) => x(d.hour)!)
      .y((d) => y(d.temperature))
      .curve(d3.curveMonotoneX);

    const path = g
      .append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", primaryColor)
      .attr("stroke-width", 3)
      .attr("d", line);

    const pathLength = path.node()?.getTotalLength() || 0;
    path
      .attr("stroke-dasharray", `${pathLength} ${pathLength}`)
      .attr("stroke-dashoffset", pathLength)
      .transition()
      .duration(1500)
      .ease(d3.easeQuadOut)
      .attr("stroke-dashoffset", 0);

    // Points
    g.selectAll(".point")
      .data(data)
      .enter()
      .append("circle")
      .attr("class", "point")
      .attr("cx", (d) => x(d.hour)!)
      .attr("cy", (d) => y(d.temperature))
      .attr("r", 0)
      .attr("fill", theme === "dark" ? "hsl(222, 47%, 11%)" : "hsl(0, 0%, 100%)")
      .attr("stroke", primaryColor)
      .attr("stroke-width", 2)
      .transition()
      .delay((_, i) => 1000 + i * 50)
      .duration(300)
      .attr("r", 5);

    // X Axis
    g.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll("text")
      .attr("fill", textColor)
      .attr("font-size", "12px");

    g.select(".domain").attr("stroke", gridColor);
    g.selectAll(".tick line").attr("stroke", gridColor);

    // Y Axis
    g.append("g")
      .call(
        d3.axisLeft(y).ticks(5).tickFormat((d) => `${d}°`)
      )
      .selectAll("text")
      .attr("fill", textColor)
      .attr("font-size", "12px");

    // Temperature labels
    g.selectAll(".temp-label")
      .data(data)
      .enter()
      .append("text")
      .attr("class", "temp-label")
      .attr("x", (d) => x(d.hour)!)
      .attr("y", (d) => y(d.temperature) - 15)
      .attr("text-anchor", "middle")
      .attr("fill", textColor)
      .attr("font-size", "11px")
      .attr("font-weight", "500")
      .attr("opacity", 0)
      .text((d) => `${d.temperature}°`)
      .transition()
      .delay((_, i) => 1200 + i * 50)
      .duration(300)
      .attr("opacity", 1);
  }, [data, theme]);

  return (
    <svg
      ref={svgRef}
      className="w-full h-[280px]"
      preserveAspectRatio="xMidYMid meet"
    />
  );
}
