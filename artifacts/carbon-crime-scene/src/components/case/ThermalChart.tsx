import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

export function ThermalChart({ trend }: { trend: number[] }) {
  const data = trend.map((value, i) => ({
    day: `Day ${i + 1}`,
    value,
  }));
  const peakIndex = trend.reduce(
    (best, v, i) => (v > trend[best] ? i : best),
    0,
  );
  const threshold = 70;

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="flex items-center justify-between mb-1">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
            THERMAL ACTIVITY TREND
          </div>
          <h2 className="text-xl font-semibold">Seven-Observation Thermal Index</h2>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-px bg-primary" />
            Index
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-px border-t border-dashed border-destructive" />
            Threshold
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(215,38,56,0.8)]" />
            Anomaly
          </div>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4">
        Seven-observation simulated thermal index for the selected case.
      </p>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 14, bottom: 0, left: -10 }}>
            <defs>
              <linearGradient id="thermalGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="hsl(29 100% 50%)" stopOpacity={0.6} />
                <stop offset="100%" stopColor="hsl(29 100% 50%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="hsl(215 16% 14%)" strokeDasharray="3 3" />
            <XAxis
              dataKey="day"
              stroke="hsl(215 14% 45%)"
              tick={{ fontSize: 10, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={{ stroke: "hsl(215 16% 14%)" }}
            />
            <YAxis
              stroke="hsl(215 14% 45%)"
              tick={{ fontSize: 10, fontFamily: "monospace" }}
              tickLine={false}
              axisLine={{ stroke: "hsl(215 16% 14%)" }}
              domain={[0, 100]}
            />
            <Tooltip
              contentStyle={{
                background: "hsl(220 12% 9%)",
                border: "1px solid hsl(215 16% 14%)",
                borderRadius: 4,
                fontFamily: "monospace",
                fontSize: 12,
              }}
              labelStyle={{ color: "hsl(29 100% 50%)" }}
            />
            <ReferenceLine
              y={threshold}
              stroke="hsl(354 70% 50%)"
              strokeDasharray="4 4"
              label={{
                value: "Anomaly threshold",
                fill: "hsl(354 70% 60%)",
                fontSize: 10,
                fontFamily: "monospace",
                position: "insideTopRight",
              }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="hsl(29 100% 50%)"
              strokeWidth={2}
              fill="url(#thermalGrad)"
            />
            <ReferenceDot
              x={`Day ${peakIndex + 1}`}
              y={trend[peakIndex]}
              r={6}
              fill="hsl(354 70% 50%)"
              stroke="hsl(354 70% 80%)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
