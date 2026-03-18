"use client"

import { useState, useEffect, useRef } from "react"
import * as d3 from "d3"

const data = [
  { month: "JAN", value: 2000 },
  { month: "FEB", value: 4000 },
  { month: "MAR", value: 3000 },
  { month: "APR", value: 4800, highlight: true, label: "+17.8%" },
  { month: "MAY", value: 2500 },
  { month: "JUN", value: 4000 },
]

export function EngagementRateChart() {
  const [period, setPeriod] = useState<"monthly" | "annually">("annually")
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const margin = { top: 40, right: 30, left: 45, bottom: 30 }
    const innerWidth = width - margin.left - margin.right
    const innerHeight = height - margin.top - margin.bottom

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()

    svg.attr("width", width).attr("height", height)

    // Define stripe patterns
    const defs = svg.append("defs")

    // Clip path to prevent overflow
    defs.append("clipPath")
      .attr("id", "chart-clip")
      .append("rect")
      .attr("x", 0)
      .attr("y", 0)
      .attr("width", innerWidth)
      .attr("height", innerHeight)

    // Pattern for regular bars (light green with diagonal stripes)
    const patternLight = defs.append("pattern")
      .attr("id", "stripe-light")
      .attr("patternUnits", "userSpaceOnUse")
      .attr("width", 8)
      .attr("height", 8)
      .attr("patternTransform", "rotate(-45)")

    patternLight.append("rect")
      .attr("width", 8)
      .attr("height", 8)
      .attr("fill", "#bbf7d0")

    patternLight.append("line")
      .attr("x1", 0).attr("y1", 0)
      .attr("x2", 0).attr("y2", 8)
      .attr("stroke", "#86efac")
      .attr("stroke-width", 3)

    // Pattern for highlighted bar (dark green with diagonal stripes)
    const patternDark = defs.append("pattern")
      .attr("id", "stripe-dark")
      .attr("patternUnits", "userSpaceOnUse")
      .attr("width", 8)
      .attr("height", 8)
      .attr("patternTransform", "rotate(-45)")

    patternDark.append("rect")
      .attr("width", 8)
      .attr("height", 8)
      .attr("fill", "#16a34a")

    patternDark.append("line")
      .attr("x1", 0).attr("y1", 0)
      .attr("x2", 0).attr("y2", 8)
      .attr("stroke", "#15803d")
      .attr("stroke-width", 3)

    const g = svg.append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`)

    // Scales
    const x = d3.scaleBand()
      .domain(data.map(d => d.month))
      .range([0, innerWidth])
      .padding(0.38)

    const y = d3.scaleLinear()
      .domain([0, 5500])
      .range([innerHeight, 0])

    // Horizontal dashed grid lines
    const yAxisTicks = [0, 1000, 2000, 3000, 4000, 5000]
    yAxisTicks.forEach(tick => {
      g.append("line")
        .attr("x1", 0)
        .attr("x2", innerWidth)
        .attr("y1", y(tick))
        .attr("y2", y(tick))
        .attr("stroke", "#e5e7eb")
        .attr("stroke-dasharray", "4,4")
        .attr("stroke-width", 1)
    })

    // Y axis labels
    g.append("g")
      .attr("class", "y-axis")
      .call(d3.axisLeft(y)
        .tickValues(yAxisTicks)
        .tickFormat(d => `${Number(d) / 1000}k`)
        .tickSize(0)
      )
      .call(ax => ax.select(".domain").remove())
      .call(ax => ax.selectAll("text")
        .attr("fill", "#9ca3af")
        .attr("font-size", "11px")
        .attr("x", -8)
      )

    // X axis labels
    g.append("g")
      .attr("class", "x-axis")
      .attr("transform", `translate(0,${innerHeight})`)
      .call(d3.axisBottom(x).tickSize(0))
      .call(ax => ax.select(".domain").remove())
      .call(ax => ax.selectAll("text")
        .attr("fill", "#9ca3af")
        .attr("font-size", "11px")
        .attr("dy", "1.2em")
      )

    // Bars with fully rounded tops (stadium shape)
    const barWidth = x.bandwidth()
    const radius = barWidth / 2

    const barsGroup = g.append("g").attr("clip-path", "url(#chart-clip)")

    barsGroup.selectAll(".bar")
      .data(data)
      .join("path")
      .attr("class", "bar")
      .attr("d", d => {
        const xPos = x(d.month)!
        const yPos = y(d.value)
        const r = Math.min(radius, (innerHeight - yPos) / 2)
        return `
          M ${xPos},${innerHeight}
          L ${xPos},${yPos + r}
          Q ${xPos},${yPos} ${xPos + r},${yPos}
          Q ${xPos + barWidth},${yPos} ${xPos + barWidth},${yPos + r}
          L ${xPos + barWidth},${innerHeight}
          Z
        `
      })
      .attr("fill", d => d.highlight ? "url(#stripe-dark)" : "url(#stripe-light)")

    // Dot on top of highlighted bar
    const highlighted = data.find(d => d.highlight)
    if (highlighted) {
      const cx = x(highlighted.month)! + barWidth / 2
      const cy = y(highlighted.value)

      // Tooltip badge
      const tooltipW = 56
      const tooltipH = 22
      const tooltipX = cx - tooltipW / 2
      const tooltipY = cy - tooltipH - 10

      const tooltipG = g.append("g")

      tooltipG.append("rect")
        .attr("x", tooltipX)
        .attr("y", tooltipY)
        .attr("width", tooltipW)
        .attr("height", tooltipH)
        .attr("rx", 11)
        .attr("fill", "#166534")

      tooltipG.append("text")
        .attr("x", cx)
        .attr("y", tooltipY + tooltipH / 2 + 4)
        .attr("text-anchor", "middle")
        .attr("fill", "white")
        .attr("font-size", "11px")
        .attr("font-weight", "600")
        .text(highlighted.label || "")

      // Circle dot on top of bar
      g.append("circle")
        .attr("cx", cx)
        .attr("cy", cy)
        .attr("r", 5)
        .attr("fill", "#166534")
        .attr("stroke", "white")
        .attr("stroke-width", 2)
    }

  }, [period])

  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm flex flex-col w-full h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
          </div>
          <h3 className="font-semibold text-foreground">Engagement Rate</h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex bg-muted rounded-full p-1">
            <button
              onClick={() => setPeriod("monthly")}
              className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                period === "monthly"
                  ? "bg-card text-foreground shadow-sm"
                  : "text-muted-foreground"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setPeriod("annually")}
              className={`px-4 py-1.5 text-sm rounded-full transition-colors ${
                period === "annually"
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground"
              }`}
            >
              Annually
            </button>
          </div>
          <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </button>
        </div>
      </div>

      {/* Chart */}
      <div ref={containerRef} className="flex-1 min-h-48 overflow-hidden">
        <svg ref={svgRef} className="w-full h-full overflow-hidden" />
      </div>
    </div>
  )
}
