import React from 'react';
import { 
  AlertOctagon, Flame, Zap, Wind, 
  Droplets 
} from 'lucide-react';
import { TelemetryData, UserRole } from '../types/scada';
import { telemetryService } from '../services/telemetryService';

interface LiveScadaMimicProps {
  telemetry: TelemetryData;
  userRole: UserRole;
}

export const LiveScadaMimic: React.FC<LiveScadaMimicProps> = ({
  telemetry,
  userRole
}) => {
  const canControl = ['Operator', 'Shift Engineer', 'Plant Manager', 'Admin'].includes(userRole);

  const handlePumpToggle = (pump: 'A' | 'B') => {
    if (!canControl) return;
    const currentState = pump === 'A' ? telemetry.feed_pump_a_active : telemetry.feed_pump_b_active;
    telemetryService.togglePump(pump, !currentState);
  };

  const handleEmergencyTrip = () => {
    if (!canControl) return;
    telemetryService.toggleEmergencyTrip(!telemetry.turbine_trip);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* SCADA Mimic Toolbar */}
      <div className="industrial-card p-4 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-bold text-slate-100 flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span>THERMAL POWER PLANT SCADA MIMIC DIAGRAM (ISA-101)</span>
          </h2>
          <p className="text-xs text-slate-400">
            HMI Process Schematic | Water & Steam Fluid Loop | Realtime Control Overrides
          </p>
        </div>

        {/* Control Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handlePumpToggle('A')}
            disabled={!canControl}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition flex items-center space-x-1.5 ${
              telemetry.feed_pump_a_active
                ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            } ${!canControl && 'opacity-50 cursor-not-allowed'}`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>Pump A: {telemetry.feed_pump_a_active ? 'RUNNING' : 'STOPPED'}</span>
          </button>

          <button
            onClick={() => handlePumpToggle('B')}
            disabled={!canControl}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition flex items-center space-x-1.5 ${
              telemetry.feed_pump_b_active
                ? 'bg-emerald-600/20 text-emerald-400 border-emerald-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            } ${!canControl && 'opacity-50 cursor-not-allowed'}`}
          >
            <Droplets className="w-3.5 h-3.5" />
            <span>Pump B: {telemetry.feed_pump_b_active ? 'RUNNING' : 'STOPPED'}</span>
          </button>

          <button
            onClick={handleEmergencyTrip}
            disabled={!canControl}
            className={`px-4 py-1.5 rounded-lg text-xs font-bold border transition flex items-center space-x-1.5 ${
              telemetry.turbine_trip
                ? 'bg-red-600 text-white border-red-500 animate-pulse'
                : 'bg-red-950/40 text-red-400 border-red-800 hover:bg-red-900/60'
            } ${!canControl && 'opacity-50 cursor-not-allowed'}`}
          >
            <AlertOctagon className="w-4 h-4" />
            <span>{telemetry.turbine_trip ? 'RESET TURBINE TRIP' : 'EMERGENCY TURBINE TRIP'}</span>
          </button>
        </div>
      </div>

      {/* Main Interactive SCADA SVG Canvas Schematic */}
      <div className="industrial-card p-6 bg-[#070D19] relative overflow-hidden min-h-[520px]">
        
        {/* Dynamic Alarm Overlay Header if tripped */}
        {telemetry.turbine_trip && (
          <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white text-xs font-bold px-6 py-2 rounded-lg border border-red-400 shadow-xl z-30 flex items-center space-x-2">
            <AlertOctagon className="w-4 h-4" />
            <span>EMERGENCY TRIP ACTIVATED - MAIN STEAM VALVE CLOSED</span>
          </div>
        )}

        <svg viewBox="0 0 1000 500" className="w-full h-full text-slate-300 font-mono select-none">
          
          <defs>
            <linearGradient id="boilerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#dc2626" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#991b1b" stopOpacity="0.95" />
            </linearGradient>
            <linearGradient id="turbineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#1d4ed8" />
            </linearGradient>
            <linearGradient id="coolingTowerGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>

          {/* PIPELINES */}
          {/* Feed Water Line */}
          <path d="M 120 420 L 260 420 L 260 320" fill="none" stroke="#0284c7" strokeWidth="6" />
          <path d="M 120 420 L 260 420 L 260 320" fill="none" stroke="#38bdf8" strokeWidth="3" className="animate-flow-pipe" />

          {/* High Pressure Steam Line */}
          <path d="M 320 140 L 460 140 L 460 220 L 560 220" fill="none" stroke="#d97706" strokeWidth="6" />
          {!telemetry.turbine_trip && (
            <path d="M 320 140 L 460 140 L 460 220 L 560 220" fill="none" stroke="#fbbf24" strokeWidth="3" className="animate-flow-pipe" />
          )}

          {/* Exhaust Steam Line */}
          <path d="M 680 260 L 680 380 L 760 380" fill="none" stroke="#64748b" strokeWidth="5" />

          {/* Cooling Water Loop */}
          <path d="M 840 380 L 920 380 L 920 280" fill="none" stroke="#06b6d4" strokeWidth="4" className="animate-flow-pipe" />

          {/* EQUIPMENT DRAWINGS */}
          {/* Coal Feeder */}
          <g transform="translate(40, 200)">
            <rect x="0" y="0" width="100" height="40" rx="4" fill="#1e293b" stroke="#475569" strokeWidth="2" />
            <text x="50" y="24" textAnchor="middle" fill="#94a3b8" fontSize="10" fontWeight="bold">COAL FEEDER</text>
            <text x="50" y="36" textAnchor="middle" fill="#38bdf8" fontSize="9">{telemetry.coal_feed_rate} T/H</text>
            <line x1="10" y1="38" x2="90" y2="38" stroke="#3b82f6" strokeWidth="3" strokeDasharray="5,3" className="animate-flow-pipe" />
          </g>

          {/* Boiler Unit */}
          <g transform="translate(200, 100)">
            <rect x="0" y="0" width="120" height="250" rx="8" fill="url(#boilerGrad)" stroke="#f87171" strokeWidth="2" />
            <text x="60" y="30" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">BOILER ALPHA</text>
            <Flame className="w-7 h-7 text-amber-300 animate-pulse" x="46" y="140" />
            
            <rect x="10" y="60" width="100" height="40" rx="4" fill="rgba(15,23,42,0.9)" stroke="#ef4444" />
            <text x="60" y="76" textAnchor="middle" fill="#f59e0b" fontSize="11" fontWeight="bold">{telemetry.boiler_temp} °C</text>
            <text x="60" y="92" textAnchor="middle" fill="#06b6d4" fontSize="11" fontWeight="bold">{telemetry.boiler_pressure} Bar</text>
          </g>

          {/* Steam Drum */}
          <g transform="translate(360, 60)">
            <rect x="0" y="0" width="140" height="50" rx="20" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            <text x="70" y="22" textAnchor="middle" fill="#f8fafc" fontSize="11" fontWeight="bold">STEAM DRUM</text>
            <text x="70" y="38" textAnchor="middle" fill="#38bdf8" fontSize="10">LEVEL: {telemetry.steam_drum_level}%</text>
          </g>

          {/* Main Steam Control Valve */}
          <g transform="translate(500, 195)">
            <polygon points="0,0 30,15 0,30" fill={telemetry.turbine_trip ? "#ef4444" : "#22c55e"} />
            <polygon points="30,0 0,15 30,30" fill={telemetry.turbine_trip ? "#ef4444" : "#22c55e"} />
            <text x="15" y="-6" textAnchor="middle" fill="#94a3b8" fontSize="9">MSV-01</text>
          </g>

          {/* Steam Turbine */}
          <g transform="translate(560, 170)">
            <polygon points="0,10 120,30 120,70 0,90" fill="url(#turbineGrad)" stroke="#60a5fa" strokeWidth="2" />
            <text x="60" y="45" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">TURBINE TRB-01</text>
            <text x="60" y="62" textAnchor="middle" fill="#e0e7ff" fontSize="10">{telemetry.turbine_rpm} RPM</text>
          </g>

          {/* Generator 500MW */}
          <g transform="translate(710, 180)">
            <rect x="0" y="0" width="110" height="80" rx="6" fill="#0f172a" stroke="#22c55e" strokeWidth="2" />
            <Zap className="w-5 h-5 text-emerald-400" x="45" y="10" />
            <text x="55" y="44" textAnchor="middle" fill="#22c55e" fontSize="12" fontWeight="bold">{telemetry.generator_mw} MW</text>
            <text x="55" y="60" textAnchor="middle" fill="#94a3b8" fontSize="9">{telemetry.generator_freq} Hz | 22kV</text>
          </g>

          {/* Feed Water Pump */}
          <g transform="translate(40, 390)">
            <circle cx="30" cy="30" r="25" fill="#1e293b" stroke={telemetry.feed_pump_a_active ? "#22c55e" : "#64748b"} strokeWidth="2" />
            <text x="30" y="34" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold">PMP-A</text>
            <text x="30" y="68" textAnchor="middle" fill="#38bdf8" fontSize="9">{telemetry.feed_pump_pressure} Bar</text>
          </g>

          {/* Cooling Tower */}
          <g transform="translate(860, 160)">
            <polygon points="20,0 80,0 90,120 10,120" fill="url(#coolingTowerGrad)" stroke="#38bdf8" strokeWidth="2" />
            <text x="50" y="60" textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="bold">COOLING TOWER</text>
            <Wind className="w-5 h-5 text-cyan-300 animate-pulse" x="38" y="22" />
            <text x="50" y="90" textAnchor="middle" fill="#06b6d4" fontSize="9">IN: {telemetry.cooling_water_in}°C</text>
            <text x="50" y="102" textAnchor="middle" fill="#f59e0b" fontSize="9">OUT: {telemetry.cooling_water_out}°C</text>
          </g>

        </svg>

        {/* Bottom Sensor Summary Strip */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mt-4 pt-4 border-t border-slate-800 text-xs font-mono">
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">TURBINE VIB</span>
            <span className="text-purple-400 font-bold text-sm">{telemetry.turbine_vibration} mm/s</span>
          </div>
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">BEARING TEMP</span>
            <span className="text-amber-400 font-bold text-sm">{telemetry.turbine_bearing_temp} °C</span>
          </div>
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">GRID VOLTAGE</span>
            <span className="text-emerald-400 font-bold text-sm">{telemetry.generator_voltage} kV</span>
          </div>
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">POWER FACTOR</span>
            <span className="text-sky-400 font-bold text-sm">{telemetry.power_factor}</span>
          </div>
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">COND. VACUUM</span>
            <span className="text-cyan-400 font-bold text-sm">{telemetry.condenser_vacuum} kPa</span>
          </div>
          <div className="bg-slate-900 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block text-[10px]">ID FAN VIB</span>
            <span className="text-slate-200 font-bold text-sm">{telemetry.id_fan_vibration} mm/s</span>
          </div>
        </div>

      </div>
    </div>
  );
};
