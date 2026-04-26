import { AlertTriangle, Clock, Bell } from 'lucide-react';

interface AlertPanelProps {
  lastSpike: string | null;
  status: 'normal' | 'anomaly';
}

export function AlertPanel({ lastSpike, status }: AlertPanelProps) {
  const isAnomaly = status === 'anomaly';

  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-8 border transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.3)] ${
        isAnomaly
          ? 'bg-gradient-to-br from-[#1a1a24] to-[#ff3366]/10 border-[rgba(255,51,102,0.5)] shadow-[0_0_30px_rgba(255,51,102,0.3)]'
          : 'bg-gradient-to-br from-[#13131a] to-[#1a1a24] border-[rgba(0,217,255,0.2)]'
      }`}
    >
      {isAnomaly && (
        <>
          <div className="absolute inset-0 bg-[#ff3366] opacity-5 animate-pulse" />
          <div className="absolute inset-0 border-2 border-[#ff3366] rounded-2xl opacity-40 animate-pulse" />
        </>
      )}

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            {isAnomaly ? (
              <>
                <AlertTriangle className="w-8 h-8 text-[#ff3366] animate-pulse" strokeWidth={2.5} />
                <div className="absolute inset-0 blur-xl bg-[#ff3366] opacity-70 animate-pulse" />
              </>
            ) : (
              <>
                <Bell className="w-8 h-8 text-[#00d9ff]" strokeWidth={2.5} />
                <div className="absolute inset-0 blur-xl bg-[#00d9ff] opacity-40" />
              </>
            )}
          </div>
          <div>
            <h3
              className={`text-2xl transition-colors duration-300 ${
                isAnomaly ? 'text-[#ff3366]' : 'text-[#00d9ff]'
              }`}
              style={{
                fontFamily: "'Orbitron', sans-serif",
                textShadow: isAnomaly
                  ? '0 0 20px rgba(255, 51, 102, 0.6)'
                  : '0 0 20px rgba(0, 217, 255, 0.4)'
              }}
            >
              {isAnomaly ? 'ALERT ACTIVE' : 'ALERT PANEL'}
            </h3>
            <p className="text-sm text-[#8a8a9e] mt-1">
              {isAnomaly ? 'Anomaly detection in progress' : 'System monitoring active'}
            </p>
          </div>
        </div>

        <div className={`p-6 rounded-xl border transition-all duration-300 ${
          isAnomaly
            ? 'bg-[#ff3366]/10 border-[rgba(255,51,102,0.3)]'
            : 'bg-[#1a1a24]/50 border-[rgba(0,217,255,0.15)]'
        }`}>
          <div className="flex items-start gap-4">
            <Clock className={`w-6 h-6 mt-1 transition-colors duration-300 ${
              isAnomaly ? 'text-[#ff3366]' : 'text-[#00d9ff]'
            }`} strokeWidth={2} />
            <div className="flex-1 min-w-0">
              <div className="text-sm text-[#8a8a9e] mb-2" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                LAST SPIKE DETECTED AT:
              </div>
              <div
                className={`text-lg font-semibold transition-colors duration-300 ${
                  isAnomaly ? 'text-[#ff3366] animate-pulse' : 'text-[#e0e0e8]'
                }`}
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {lastSpike || 'No anomalies detected'}
              </div>
            </div>
          </div>
        </div>

        {isAnomaly && (
          <div className="mt-4 flex items-center gap-3 p-4 rounded-xl bg-[#ff3366]/10 border border-[rgba(255,51,102,0.3)]">
            <div className="w-3 h-3 rounded-full bg-[#ff3366] animate-pulse shadow-[0_0_15px_rgba(255,51,102,0.8)]" />
            <span className="text-sm text-[#ff3366] font-semibold" style={{ fontFamily: "'Orbitron', sans-serif" }}>
              WARNING: Current threshold exceeded
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
