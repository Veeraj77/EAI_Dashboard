import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { BarChart3 } from 'lucide-react';

interface DataPoint {
  time: string;
  rawCurrent: number;
  movingAvg: number;
  difference: number;
  status: number;
  isAnomaly: boolean;
}

interface DifferenceChartProps {
  data: DataPoint[];
}

export function DifferenceChart({ data }: DifferenceChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const isSpike = payload[0].payload.isAnomaly;
      return (
        <div className={`bg-[#13131a] border rounded-lg p-3 ${
          isSpike
            ? 'border-[rgba(255,51,102,0.5)] shadow-[0_0_20px_rgba(255,51,102,0.4)]'
            : 'border-[rgba(255,170,0,0.4)] shadow-[0_0_20px_rgba(255,170,0,0.3)]'
        }`}>
          <p className="text-xs text-[#8a8a9e] mb-1">{payload[0].payload.time}</p>
          <p className={`font-semibold ${isSpike ? 'text-[#ff3366]' : 'text-[#ffaa00]'}`}>
            {payload[0].value.toFixed(3)} A
          </p>
          {isSpike && (
            <p className="text-xs text-[#ff3366] mt-1">⚠ SPIKE</p>
          )}
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (payload.isAnomaly) {
      return (
        <g>
          <circle
            cx={cx}
            cy={cy}
            r={8}
            fill="#ff3366"
            stroke="#ff3366"
            strokeWidth={2}
            opacity={0.9}
            filter="url(#glowRed)"
          />
          <circle
            cx={cx}
            cy={cy}
            r={14}
            fill="none"
            stroke="#ff3366"
            strokeWidth={2}
            opacity={0.5}
            className="animate-ping"
          />
        </g>
      );
    }
    return null;
  };

  const threshold = 0.5;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#13131a] to-[#1a1a24] p-6 border border-[rgba(255,170,0,0.2)] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#ffaa00]/5 to-transparent" />

      <div className="relative z-10 mb-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <BarChart3 className="w-5 h-5 text-[#ffaa00]" strokeWidth={2.5} />
          <h3
            className="text-lg text-[#e0e0e8]"
            style={{ fontFamily: "'Orbitron', sans-serif" }}
          >
            DIFFERENCE
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-0.5 bg-[#8a8a9e]" />
          <span className="text-xs text-[#8a8a9e]">Threshold</span>
        </div>
      </div>

      <div className="relative z-10" style={{ height: '280px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <filter id="glowOrange">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <filter id="glowRed">
                <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255, 170, 0, 0.08)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255, 170, 0, 0.2)' }}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(255, 170, 0, 0.2)' }}
              domain={[-0.2, 1.5]}
              label={{
                value: 'Δ Current (A)',
                angle: -90,
                position: 'insideLeft',
                fill: '#8a8a9e',
                fontSize: 11,
                style: { fontFamily: "'Orbitron', sans-serif" }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              y={threshold}
              stroke="#8a8a9e"
              strokeDasharray="5 5"
              strokeWidth={1.5}
            />
            <Line
              type="monotone"
              dataKey="difference"
              stroke="#ffaa00"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{
                r: 5,
                fill: '#ffaa00',
                stroke: '#ffaa00',
                strokeWidth: 2
              }}
              filter="url(#glowOrange)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
