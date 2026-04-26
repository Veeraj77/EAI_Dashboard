import { useState, useEffect, useRef } from 'react';
import { RawCurrentChart } from './components/RawCurrentChart';
import { MovingAverageChart } from './components/MovingAverageChart';
import { DifferenceChart } from './components/DifferenceChart';
import { SystemStatusChart } from './components/SystemStatusChart';
import { ConnectionStatus } from './components/ConnectionStatus';
import { ControlPanel } from './components/ControlPanel';
import { AlertPanel } from './components/AlertPanel';
import { Activity, AlertCircle } from 'lucide-react';

import { fetchThingSpeakData } from "../services/api";

interface DataPoint {
  time: string;
  rawCurrent: number;
  movingAvg: number;
  difference: number;
  status: number;
  isAnomaly: boolean;
}

export default function App() {
  const [mode, setMode] = useState<'live' | 'history'>('live');
  const [relayStatus, setRelayStatus] = useState<'on' | 'off'>('on');
  const [systemStatus, setSystemStatus] = useState<'normal' | 'anomaly'>('normal');
  const [lastSpike, setLastSpike] = useState<string | null>(null);
  const [data, setData] = useState<DataPoint[]>([]);
  const [currentTime, setCurrentTime] = useState(new Date());

  // ✅ track last update
  const lastTimestamp = useRef<string>("");

  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  /*
  🔥 ThingSpeak Data Fetch (FIXED)
  */

  useEffect(() => {
    const loadData = async () => {
      const result = await fetchThingSpeakData();

      if (result.length === 0) return;

      const latestTime = result[result.length - 1].time;

      // ✅ only update when new data comes
      if (latestTime !== lastTimestamp.current) {

        const formatted: DataPoint[] = result.map((item: any) => ({
          time: new Date(item.time).toLocaleTimeString(),

          rawCurrent: item.rawCurrent,
          movingAvg: item.movingAverage,
          difference: item.difference,
          status: item.status,

          isAnomaly: item.status === 1
        }));

        setData(formatted);
        lastTimestamp.current = latestTime;

        // update system status
        const latest = formatted[formatted.length - 1];

        if (latest.status === 1) {
          setSystemStatus('anomaly');
          setLastSpike(new Date().toLocaleString());

          setTimeout(() => {
            setSystemStatus('normal');
          }, 4000);
        } else {
          setSystemStatus('normal');
        }

        console.log("Updated with new data:", latestTime);

      } else {
        console.log("No new data → graph static");
      }
    };

    loadData();

    // ✅ match ThingSpeak interval
    const interval = setInterval(loadData, 15000);

    return () => clearInterval(interval);
  }, []);

  /*
  🔥 Simulation data (ONLY in history mode)
  */

  useEffect(() => {
    if (mode !== 'history') return;

    const initialData: DataPoint[] = Array.from({ length: 30 }, (_, i) => {
      const baseValue = 2.5 + Math.random() * 0.3;

      return {
        time: new Date(Date.now() - (29 - i) * 2000).toLocaleTimeString(),

        rawCurrent: parseFloat(baseValue.toFixed(3)),
        movingAvg: parseFloat(baseValue.toFixed(3)),
        difference: parseFloat((Math.random() * 0.1 - 0.05).toFixed(3)),

        status: 0,
        isAnomaly: false
      };
    });

    setData(initialData);
  }, [mode]);

  /*
  🔥 Live simulation (disabled unless history mode)
  */

  useEffect(() => {
    if (mode !== 'history') return;

    const interval = setInterval(() => {
      const anomalyChance = Math.random();
      const isAnomaly = anomalyChance > 0.93;

      const baseValue = 2.5 + (Math.random() - 0.5) * 0.4;

      const rawCurrent = isAnomaly
        ? baseValue + 0.8 + Math.random() * 0.7
        : baseValue;

      setData(prev => {
        const recentValues = prev.slice(-9).map(d => d.rawCurrent);
        recentValues.push(rawCurrent);

        const movingAvg =
          recentValues.reduce((a, b) => a + b, 0) /
          recentValues.length;

        const difference = rawCurrent - movingAvg;

        const newPoint: DataPoint = {
          time: new Date().toLocaleTimeString(),

          rawCurrent: parseFloat(rawCurrent.toFixed(3)),
          movingAvg: parseFloat(movingAvg.toFixed(3)),
          difference: parseFloat(difference.toFixed(3)),

          status: isAnomaly ? 1 : 0,
          isAnomaly
        };

        return [...prev.slice(1), newPoint];
      });

    }, 2000);

    return () => clearInterval(interval);
  }, [mode]);

  return (
    <div className="min-h-screen w-full bg-[#0a0a0f] p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">

        <div className="flex justify-between items-center">
          <h1 className="text-2xl text-[#00d9ff]">
            IoT CURRENT & VOLTAGE ANOMALY DETECTION
          </h1>
          <ConnectionStatus />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RawCurrentChart data={data} />
          <MovingAverageChart data={data} />
          <DifferenceChart data={data} />
          <SystemStatusChart data={data} systemStatus={systemStatus} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <AlertPanel lastSpike={lastSpike} status={systemStatus} />

          <ControlPanel
            mode={mode}
            setMode={setMode}
            relayStatus={relayStatus}
            setRelayStatus={setRelayStatus}
          />
        </div>

      </div>
    </div>
  );
}