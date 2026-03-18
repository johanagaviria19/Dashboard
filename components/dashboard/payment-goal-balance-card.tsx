"use client"

import { useEffect, useRef } from "react"
import * as d3 from "d3"

const chartData = [
  { x: 0,  y: 40 },
  { x: 1,  y: 55 },
  { x: 2,  y: 35 },
  { x: 3,  y: 60 },
  { x: 4,  y: 42 },
  { x: 5,  y: 68 },
  { x: 6,  y: 50 },
  { x: 7,  y: 62 },
  { x: 8,  y: 38 },
  { x: 9,  y: 55 },
  { x: 10, y: 48 },
]

function AreaChart() {
  const svgRef = useRef<SVGSVGElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!svgRef.current || !containerRef.current) return

    const container = containerRef.current
    const width = container.clientWidth
    const height = container.clientHeight

    const svg = d3.select(svgRef.current)
    svg.selectAll("*").remove()
    svg.attr("width", width).attr("height", height)

    const defs = svg.append("defs")

    // Vertical gradient: green → transparent
    const gradient = defs.append("linearGradient")
      .attr("id", "balance-gradient")
      .attr("x1", "0%").attr("y1", "0%")
      .attr("x2", "0%").attr("y2", "100%")
    gradient.append("stop")
      .attr("offset", "0%")
      .attr("stop-color", "#22c55e")
      .attr("stop-opacity", 0.35)
    gradient.append("stop")
      .attr("offset", "100%")
      .attr("stop-color", "#22c55e")
      .attr("stop-opacity", 0.02)

    const xScale = d3.scaleLinear().domain([0, chartData.length - 1]).range([0, width])
    const yScale = d3.scaleLinear().domain([20, 80]).range([height, 0])

    // Horizontal dashed guide lines
    const ticks = [30, 45, 60, 75]
    ticks.forEach(t => {
      svg.append("line")
        .attr("x1", 0).attr("x2", width)
        .attr("y1", yScale(t)).attr("y2", yScale(t))
        .attr("stroke", "#d1fae5")
        .attr("stroke-width", 1)
        .attr("stroke-dasharray", "4 4")
    })

    const line = d3.line<{ x: number; y: number }>()
      .x(d => xScale(d.x))
      .y(d => yScale(d.y))
      .curve(d3.curveCatmullRom.alpha(0.5))

    const area = d3.area<{ x: number; y: number }>()
      .x(d => xScale(d.x))
      .y0(height)
      .y1(d => yScale(d.y))
      .curve(d3.curveCatmullRom.alpha(0.5))

    svg.append("path")
      .datum(chartData)
      .attr("fill", "url(#balance-gradient)")
      .attr("d", area)

    svg.append("path")
      .datum(chartData)
      .attr("fill", "none")
      .attr("stroke", "#22c55e")
      .attr("stroke-width", 2.5)
      .attr("d", line)

  }, [])

  return (
    <div ref={containerRef} className="w-full" style={{ height: 130 }}>
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  )
}

export function PaymentGoalBalanceCard() {
  return (
    <div className="bg-card rounded-3xl p-5 shadow-sm flex flex-col">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-foreground text-base">Payment Goal</h3>
          <p className="text-sm text-muted-foreground">Total amount goal</p>
        </div>
        <button className="w-8 h-8 rounded-lg border border-border flex items-center justify-center hover:bg-muted transition-colors">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </button>
      </div>

      {/* Total Balance */}
      <div className="text-center mb-1">
        <p className="text-xs text-muted-foreground">Total Balance</p>
        <p className="text-4xl font-bold text-foreground tracking-tight">$32,678.90</p>
      </div>

      {/* Area Chart */}
      <div className="my-3">
        <AreaChart />
      </div>

      {/* Send / Receive Buttons */}
      <div className="flex items-center gap-3 mt-auto">
        <button className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-primary/90 transition-colors">
          Send
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="19" x2="12" y2="5" />
            <polyline points="5 12 12 5 19 12" />
          </svg>
        </button>
        <button className="flex items-center gap-2 bg-muted text-foreground px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-muted/70 transition-colors">
          Receive
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <line x1="12" y1="5" x2="12" y2="19" />
            <polyline points="19 12 12 19 5 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
