import { useState, useEffect } from "react";
import { Cpu, HelpCircle } from "lucide-react";

export default function ClimateWidget() {
  const [data, setData] = useState({
    temp: 94,
    humidity: 68,
    stress: "EXTREME",
    load: 92,
    loadColor: "text-error",
    advice: "Severe thermal stress detected. HVAC system operation at high capacity. Preventive thermal calibration recommended to avoid mechanical coil degradation."
  });

  useEffect(() => {
    const updateSimulatedClimate = () => {
      const now = new Date();
      const seconds = now.getSeconds();

      // Simulating temperature waves between 91°F and 97°F
      const simulatedTemp = Math.round(94 + Math.sin(seconds * 0.1) * 3);
      const simulatedHumidity = Math.round(66 + Math.cos(seconds * 0.1) * 4);

      let loadPercent, loadColor, adviceText, stressLevel;
      if (simulatedTemp >= 95) {
        loadPercent = Math.round(88 + Math.sin(seconds * 0.05) * 4);
        loadColor = "#ba1a1a"; // var(--error)
        stressLevel = "CRITICAL";
        adviceText = "CRITICAL THERMAL LEVEL: Ambient heat index exceeds 95°F. Your compressor is running at maximum continuous capacity cycles. Preventive thermal calibration advised to avoid head lockouts.";
      } else if (simulatedTemp >= 93) {
        loadPercent = Math.round(80 + Math.sin(seconds * 0.05) * 4);
        loadColor = "#eab308"; // Amber
        stressLevel = "HIGH STRESS";
        adviceText = "HIGH COOLING COEFFICIENT: Indoor humidity levels are rising. Systems running capacity shows heavy load curves. Evaporator and filter cleanout is recommended.";
      } else {
        loadPercent = Math.round(70 + Math.sin(seconds * 0.05) * 4);
        loadColor = "#006591"; // Secondary
        stressLevel = "NORMAL";
        adviceText = "MODERATE THERMAL DEMAND: System indices are sitting within stable thresholds. Keep thermostats adjusted to ECO settings for structural energy balance.";
      }

      setData({
        temp: simulatedTemp,
        humidity: simulatedHumidity,
        stress: stressLevel,
        load: loadPercent,
        loadColor: loadColor,
        advice: adviceText
      });
    };

    updateSimulatedClimate();
    const interval = setInterval(updateSimulatedClimate, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      id="atmospheric-widget"
      className="bg-slate-900/85 border border-slate-700/50 backdrop-blur-md rounded-2xl p-6 md:p-8 text-white shadow-2xl space-y-6 max-w-md lg:ml-auto w-full relative overflow-hidden"
    >
      {/* Visual background atmospheric aura */}
      <div 
        className="absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] transition-colors duration-1000 opacity-20 pointer-events-none" 
        style={{
          backgroundColor: data.stress === "CRITICAL" ? "#ba1a1a" : data.stress === "HIGH STRESS" ? "#eab308" : "#006591"
        }}
      />

      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <span className="font-mono text-xs uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
          <Cpu className="w-3.5 h-3.5 text-secondary-container" /> Atmospheric Sensor Node
        </span>
        <div className="flex items-center gap-2 text-[#10b981] font-mono text-[10px] md:text-xs font-bold">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
          </span>
          SIMULATED LIVE
        </div>
      </div>

      <div className="flex items-baseline gap-1">
        <div className="text-5xl md:text-6xl font-extrabold text-white tracking-tight" id="widget-current-temp">
          {data.temp}
        </div>
        <div className="text-2xl text-slate-400 font-semibold">°F</div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3">
          <div className="text-xs text-slate-400 font-medium mb-1">Ambient Humidity</div>
          <div className="font-mono text-sm md:text-base font-bold text-white" id="widget-humidity">
            {data.humidity}%
          </div>
        </div>
        <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3">
          <div className="text-xs text-slate-400 font-medium mb-1">Climate Stress</div>
          <div 
            className="font-mono text-sm md:text-base font-bold transition-colors duration-1000"
            style={{
              color: data.stress === "CRITICAL" ? "#ba1a1a" : data.stress === "HIGH STRESS" ? "#eab308" : "#39b8fd"
            }}
            id="widget-heat-index"
          >
            {data.stress}
          </div>
        </div>
        <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3">
          <div className="text-xs text-slate-400 font-medium mb-1">AC Load Index</div>
          <div 
            className="font-mono text-sm md:text-base font-bold transition-colors duration-1000" 
            style={{ color: data.loadColor }}
            id="widget-ac-load"
          >
            Peak ({data.load}%)
          </div>
        </div>
        <div className="bg-slate-950/40 border border-slate-800/60 rounded-xl p-3">
          <div className="text-xs text-slate-400 font-medium mb-1">Technician Queue</div>
          <div className="font-mono text-sm md:text-base font-bold text-secondary-container" id="widget-tech-availability">
            High Demand
          </div>
        </div>
      </div>

      <div className="bg-primary-container/80 border border-slate-800 rounded-xl p-4 text-xs space-y-2">
        <span className="font-mono text-secondary-container tracking-wider uppercase font-bold text-[10px] block">SYSTEM ADVISORY</span>
        <p className="text-slate-300 leading-relaxed font-body" id="widget-advice-text">
          {data.advice}
        </p>
      </div>
    </div>
  );
}
