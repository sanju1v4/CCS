import {
  Area,
  AreaChart,
  CartesianGrid,
  ReferenceDot,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function generateSeries(seed: number, anomalyDays: number[]) {
  const days = 30;
  const data: { day: string; value: number; anomaly?: boolean }[] = [];
  let v = 30 + (seed % 20);
  for (let i = 0; i < days; i++) {
    v += (Math.sin((i + seed) * 0.7) + (Math.random() - 0.5)) * 4;
    if (anomalyDays.includes(i)) v += 35 + Math.random() * 15;
    v = Math.max(10, Math.min(100, v));
    data.push({
      day: `D${i + 1}`,
      value: Math.round(v),
      anomaly: anomalyDays.includes(i),
    });
  }
  return data;
}

export function ThermalChart({ seed = 7 }: { seed?: number }) {
  const data = generateSeries(seed, [9, 14, 19, 23, 27]);

  return (
    <div className="rounded-lg border border-border/60 bg-card/40 backdrop-blur p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-1">
            THERMAL TREND / 30-DAY
          </div>
          <h2 className="text-xl font-semibold">SWIR Intensity Timeline</h2>
        </div>
        <div className="flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-3 h-px bg-primary"></div>
            Baseline
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive shadow-[0_0_8px_rgba(215,38,56,0.8)]"></div>
            Anomaly
          </div>
        </div>
      </div>

      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, bottom: 0, left: -20 }}>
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
            <Area
              type="monotone"
              dataKey="value"
              stroke="hsl(29 100% 50%)"
              strokeWidth={2}
              fill="url(#thermalGrad)"
            />
            {data
              .filter((d) => d.anomaly)
              .map((d) => (
                <ReferenceDot
                  key={d.day}
                  x={d.day}
                  y={d.value}
                  r={5}
                  fill="hsl(354 70% 50%)"
                  stroke="hsl(354 70% 70%)"
                  strokeWidth={1.5}
                />
              ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
