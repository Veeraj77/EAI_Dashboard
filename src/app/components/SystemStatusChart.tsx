import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Shield, AlertTriangle } from 'lucide-react';

interface DataPoint {
  time: string;
  rawCurrent: number;
  movingAvg: number;
  difference: number;
  status: number;
  isAnomaly: boolean;
}

interface SystemStatusChartProps {
  data: DataPoint[];
  systemStatus: 'normal' | 'anomaly';
}

export function SystemStatusChart({ data, systemStatus }: SystemStatusChartProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const status = payload[0].value;
      return (
        <div className={`bg-[#13131a] border rounded-lg p-3 ${
          status === 1
            ? 'border-[rgba(255,51,102,0.5)] shadow-[0_0_20px_rgba(255,51,102,0.4)]'
            : 'border-[rgba(0,255,136,0.4)] shadow-[0_0_20px_rgba(0,255,136,0.3)]'
        }`}>
          <p className="text-xs text-[#8a8a9e] mb-1">{payload[0].payload.time}</p>
          <p className={`font-semibold ${status === 1 ? 'text-[#ff3366]' : 'text-[#00ff88]'}`}>
            {status === 1 ? 'ANOMALY' : 'NORMAL'}
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomDot = (props: any) => {
    const { cx, cy, payload } = props;
    if (payload.status === 1) {
      return (
        <g>
          <AlertTriangle
            x={cx - 8}
            y={cy - 8}
            width={16}
            height={16}
            className="text-[#ff3366] animate-pulse"
            strokeWidth={2.5}
          />
          <circle
            cx={cx}
            cy={cy}
            r={12}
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

  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#13131a] to-[#1a1a24] p-6 border border-[rgba(0,255,136,0.2)] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <div className={`absolute inset-0 transition-opacity duration-500 ${
        systemStatus === 'anomaly' ? 'opacity-100' : 'opacity-0'
      }`}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#ff3366] to-transparent opacity-10 animate-pulse" />
      </div>

      <div className="relative z-10 mb-4 flex items-center gap-3">
        <Shield className={`w-5 h-5 transition-colors duration-300 ${
          systemStatus === 'anomaly' ? 'text-[#ff3366]' : 'text-[#00ff88]'
        }`} strokeWidth={2.5} />
        <h3
          className="text-lg text-[#e0e0e8]"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          SYSTEM STATUS
        </h3>
      </div>

      <div className="relative z-10" style={{ height: '280px' }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="statusGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00ff88" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#00ff88" stopOpacity={0} />
              </linearGradient>
              <filter id="glowGreen">
                <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
                <feMerge>
                  <feMergeNode in="coloredBlur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(0, 255, 136, 0.08)"
              vertical={false}
            />
            <XAxis
              dataKey="time"
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 255, 136, 0.2)' }}
              interval="preserveStartEnd"
            />
            <YAxis
              stroke="#8a8a9e"
              tick={{ fill: '#8a8a9e', fontSize: 10 }}
              tickLine={false}
              axisLine={{ stroke: 'rgba(0, 255, 136, 0.2)' }}
              domain={[0, 1]}
              ticks={[0, 1]}
              tickFormatter={(value) => value === 0 ? 'Normal' : 'Anomaly'}
              label={{
                value: 'Status',
                angle: -90,
                position: 'insideLeft',
                fill: '#8a8a9e',
                fontSize: 11,
                style: { fontFamily: "'Orbitron', sans-serif" }
              }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="stepAfter"
              dataKey="status"
              stroke="#00ff88"
              strokeWidth={2.5}
              fill="url(#statusGradient)"
              dot={<CustomDot />}
              filter="url(#glowGreen)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="relative z-10 mt-4 flex items-center gap-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#00ff88] shadow-[0_0_8px_rgba(0,255,136,0.6)]" />
          <span className="text-[#8a8a9e]">0 = Normal</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-[#ff3366] shadow-[0_0_8px_rgba(255,51,102,0.6)]" />
          <span className="text-[#8a8a9e]">1 = Anomaly</span>
        </div>
      </div>
    </div>
  );
}
