import { Wifi, Cloud, Radio } from 'lucide-react';

export function ConnectionStatus() {
  return (
    <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#13131a] border border-[rgba(0,217,255,0.2)]">
      <div className="flex items-center gap-2">
        <div className="relative">
          <Wifi className="w-4 h-4 text-[#00ff88]" strokeWidth={2.5} />
          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00ff88] animate-pulse shadow-[0_0_8px_rgba(0,255,136,0.8)]" />
        </div>
        <span className="text-xs text-[#8a8a9e]" style={{ fontFamily: "'Orbitron', sans-serif" }}>WiFi</span>
      </div>

      <div className="w-px h-4 bg-[rgba(0,217,255,0.2)]" />

      <div className="flex items-center gap-2">
        <div className="relative">
          <Cloud className="w-4 h-4 text-[#00d9ff]" strokeWidth={2.5} />
          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#00d9ff] animate-pulse shadow-[0_0_8px_rgba(0,217,255,0.8)]" />
        </div>
        <span className="text-xs text-[#8a8a9e]" style={{ fontFamily: "'Orbitron', sans-serif" }}>Cloud</span>
      </div>

      <div className="w-px h-4 bg-[rgba(0,217,255,0.2)]" />

      <div className="flex items-center gap-2">
        <div className="relative">
          <Radio className="w-4 h-4 text-[#ffaa00]" strokeWidth={2.5} />
          <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#ffaa00] animate-pulse shadow-[0_0_8px_rgba(255,170,0,0.8)]" />
        </div>
        <span className="text-xs text-[#8a8a9e]" style={{ fontFamily: "'Orbitron', sans-serif" }}>IoT</span>
      </div>
    </div>
  );
}
