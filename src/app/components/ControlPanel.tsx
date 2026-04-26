import { Settings, RotateCcw, Wrench, Radio, Database, Power } from 'lucide-react';

interface ControlPanelProps {
  mode: 'live' | 'history';
  setMode: (mode: 'live' | 'history') => void;
  relayStatus: 'on' | 'off';
  setRelayStatus: (status: 'on' | 'off') => void;
  onReset: () => void;
  onRecalibrate: () => void;
}

export function ControlPanel({
  mode,
  setMode,
  relayStatus,
  setRelayStatus,
  onReset,
  onRecalibrate
}: ControlPanelProps) {
  return (
    <div className="h-full rounded-2xl bg-gradient-to-br from-[#13131a] to-[#1a1a24] p-6 border border-[rgba(0,217,255,0.2)] shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-5 h-5 text-[#00d9ff]" strokeWidth={2.5} />
        <h3
          className="text-lg text-[#e0e0e8]"
          style={{ fontFamily: "'Orbitron', sans-serif" }}
        >
          CONTROL PANEL
        </h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs text-[#8a8a9e] mb-2 block" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            MODE
          </label>
          <div className="flex items-center gap-2 p-1 bg-[#0a0a0f] rounded-xl border border-[rgba(0,217,255,0.15)]">
            <button
              onClick={() => setMode('live')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                mode === 'live'
                  ? 'bg-[#00d9ff] text-[#0a0a0f] shadow-[0_0_15px_rgba(0,217,255,0.4)]'
                  : 'text-[#8a8a9e] hover:text-[#00d9ff]'
              }`}
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Radio className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-sm font-semibold">LIVE</span>
            </button>
            <button
              onClick={() => setMode('history')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg transition-all duration-300 ${
                mode === 'history'
                  ? 'bg-[#00d9ff] text-[#0a0a0f] shadow-[0_0_15px_rgba(0,217,255,0.4)]'
                  : 'text-[#8a8a9e] hover:text-[#00d9ff]'
              }`}
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Database className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-sm font-semibold">HISTORY</span>
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs text-[#8a8a9e] mb-2 block" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            ACTIONS
          </label>
          <div className="space-y-2">
            <button
              onClick={onReset}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1a1a24] border border-[rgba(0,217,255,0.2)] text-[#00d9ff] hover:bg-[#00d9ff] hover:text-[#0a0a0f] transition-all duration-300 hover:shadow-[0_0_15px_rgba(0,217,255,0.4)]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <RotateCcw className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-sm font-semibold">RESET SYSTEM</span>
            </button>
            <button
              onClick={onRecalibrate}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1a1a24] border border-[rgba(255,170,0,0.2)] text-[#ffaa00] hover:bg-[#ffaa00] hover:text-[#0a0a0f] transition-all duration-300 hover:shadow-[0_0_15px_rgba(255,170,0,0.4)]"
              style={{ fontFamily: "'Orbitron', sans-serif" }}
            >
              <Wrench className="w-4 h-4" strokeWidth={2.5} />
              <span className="text-sm font-semibold">RECALIBRATE</span>
            </button>
          </div>
        </div>

        <div>
          <label className="text-xs text-[#8a8a9e] mb-2 block" style={{ fontFamily: "'Orbitron', sans-serif" }}>
            RELAY STATUS
          </label>
          <div className="flex items-center justify-between p-4 rounded-lg bg-[#0a0a0f] border border-[rgba(0,217,255,0.15)]">
            <div className="flex items-center gap-3">
              <Power className={`w-5 h-5 transition-colors duration-300 ${
                relayStatus === 'on' ? 'text-[#00ff88]' : 'text-[#8a8a9e]'
              }`} strokeWidth={2.5} />
              <span className="text-sm text-[#e0e0e8]" style={{ fontFamily: "'Orbitron', sans-serif" }}>
                Relay
              </span>
            </div>
            <button
              onClick={() => setRelayStatus(relayStatus === 'on' ? 'off' : 'on')}
              className={`relative w-14 h-7 rounded-full transition-all duration-300 ${
                relayStatus === 'on'
                  ? 'bg-[#00ff88] shadow-[0_0_15px_rgba(0,255,136,0.5)]'
                  : 'bg-[#2a2a3a]'
              }`}
            >
              <div
                className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all duration-300 ${
                  relayStatus === 'on' ? 'left-8' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
