import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Activity } from 'lucide-react';

interface DataPoint {
  time: string;
  rawCurrent: number;
  movingAvg: number;
  difference: number;
  status: number;
  isAnomaly: boolean;
}

interface MovingAverageChartProps {
  data: DataPoint[];
}

export function MovingAverageChart({ data }: MovingAverageChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#13131a] border border-[rgba(0,255,200,0.4)] rounded-lg p-3 shadow-[0_0_20px_rgba(0,255,200,0.3)]">
          <p className="text-xs text-[#8a8a9e] mb-1">{payload[0].payload.time}</p>
          <p className="font-semibold text-[#00ffc8]">
            {payload[0].value.toFixed(3)} A
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#13131a] to-[#1a1a24] p-6 border border-[rgba(0,255,200,0.2)] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <div className="absolute inset-0 bg-gradient-to-br from-[#00ffc8]/5 to-transparent" />

      <div className="relative z-10 mb-4 flex items-center gap-3">
        <Activity className="w-5 h-5 text-[#00ffc8]" strokeWidth={2.5} />
        <h3
          className="text-lg text-[#e0e0e8]"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          MOVING AVERAGE
        </h3>
      </div>

      <div className="relative z-10" style={{ height: '280px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <filter id="glowCyan">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0, 255, 200, 0.08)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 255, 200, 0.2)' }}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 255, 200, 0.2)' }}
              domain={[1.5, 4.5]}
              label={{
                value: 'Avg Current (A)',
                angle: -90,
                position: 'insideLeft',
                fill: '#8a8a9e',
                fontSize: 11,
                style: { fontFamily: "'Orbitron', sans-serif" }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="movingAvg"
              stroke="#00ffc8"
              strokeWidth={2.5}
              dot={false}
              activeDot={{
                r: 5,
                fill: '#00ffc8',
                stroke: '#00ffc8',
                strokeWidth: 2
              }}
              filter="url(#glowCyan)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
