import React from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Zap, Activity, Flame, ShieldCheck, CheckCircle2, ArrowUpRight, Cpu 
} from 'lucide-react';
import { TelemetryData, UserRole } from '../types/scada';

interface HomeDashboardProps {
  telemetry: TelemetryData;
  userRole: UserRole;
  onNavigateTab: (tab: any) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  telemetry,
  userRole,
  onNavigateTab
}) => {
  // Generation MW Trend Chart Options (Professional Industrial Palette)
  const generationChartOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    grid: { top: 30, right: 20, bottom: 20, left: 40 },
    xAxis: {
      type: 'category',
      data: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30', 'NOW'],
      axisLine: { lineStyle: { color: '#475569' } },
      axisLabel: { color: '#94A3B8' }
    },
    yAxis: {
      type: 'value',
      min: 400,
      max: 520,
      axisLine: { lineStyle: { color: '#475569' } },
      splitLine: { lineStyle: { color: 'rgba(51, 65, 85, 0.4)' } },
      axisLabel: { color: '#94A3B8' }
    },
    series: [
      {
        name: 'Active Generation (MW)',
        type: 'line',
        smooth: true,
        data: [488, 490, 491, 489, 493, 494, 491, telemetry.generator_mw],
        itemStyle: { color: '#0284C7' },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(2, 132, 199, 0.3)' },
              { offset: 1, color: 'rgba(2, 132, 199, 0.0)' }
            ]
          }
        }
      }
    ]
  };

  // Boiler Pressure & Temp Chart Options
  const boilerChartOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    grid: { top: 30, right: 20, bottom: 20, left: 40 },
    xAxis: {
      type: 'category',
      data: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30', 'NOW'],
      axisLine: { lineStyle: { color: '#475569' } },
      axisLabel: { color: '#94A3B8' }
    },
    yAxis: [
      { type: 'value', name: 'Temp (°C)', min: 500, max: 600, splitLine: { show: false }, axisLabel: { color: '#D97706' } },
      { type: 'value', name: 'Press (Bar)', min: 150, max: 200, splitLine: { show: false }, axisLabel: { color: '#0284C7' } }
    ],
    series: [
      {
        name: 'Boiler Temp (°C)',
        type: 'line',
        smooth: true,
        data: [542, 544, 545, 543, 546, 545, 544, telemetry.boiler_temp],
        itemStyle: { color: '#D97706' }
      },
      {
        name: 'Boiler Pressure (Bar)',
        type: 'line',
        yAxisIndex: 1,
        smooth: true,
        data: [171, 172, 172.5, 173, 172, 172.4, 172.5, telemetry.boiler_pressure],
        itemStyle: { color: '#0284C7' }
      }
    ]
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Plant Banner */}
      <div className="industrial-card p-6 bg-slate-900">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-3">
              <h2 className="text-xl font-bold text-slate-100">THERMAL POWER STATION UNIT 1</h2>
              <span className="px-2.5 py-1 rounded text-xs font-bold status-badge-running flex items-center space-x-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>GRID SYNCHRONIZED</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Supercritical 500MW Thermal Power Plant Monitoring Project | User Role: <span className="text-sky-400 font-bold">{userRole}</span>
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={() => onNavigateTab('scada')}
              className="px-3.5 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-lg shadow-sm flex items-center space-x-2 transition"
            >
              <Activity className="w-4 h-4" />
              <span>Live SCADA Mimic</span>
            </button>
            <button 
              onClick={() => onNavigateTab('twin')}
              className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs rounded-lg flex items-center space-x-2 transition"
            >
              <Cpu className="w-4 h-4 text-purple-400" />
              <span>3D Digital Twin</span>
            </button>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Active Power */}
        <div className="industrial-card p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 font-semibold">Active Power Output</p>
              <h3 className="text-2xl font-bold text-slate-100 mt-1">{telemetry.generator_mw} <span className="text-xs font-normal text-slate-400">MW</span></h3>
            </div>
            <div className="p-2.5 rounded-lg bg-sky-600/20 text-sky-400 border border-sky-500/30">
              <Zap className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 flex items-center text-xs text-emerald-400 space-x-1">
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span className="font-bold">+1.2%</span>
            <span className="text-slate-400">vs target 500MW</span>
          </div>
        </div>

        {/* Card 2: Plant OEE */}
        <div className="industrial-card p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 font-semibold">Plant Overall OEE</p>
              <h3 className="text-2xl font-bold text-emerald-400 mt-1">{telemetry.plant_oee}%</h3>
            </div>
            <div className="p-2.5 rounded-lg bg-emerald-600/20 text-emerald-400 border border-emerald-500/30">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-400">
            Availability: <span className="text-emerald-400 font-bold">99.2%</span> | Optimal
          </div>
        </div>

        {/* Card 3: Boiler Temperature */}
        <div className="industrial-card p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 font-semibold">Main Boiler Temp</p>
              <h3 className="text-2xl font-bold text-amber-400 mt-1">{telemetry.boiler_temp} <span className="text-xs font-normal text-slate-400">°C</span></h3>
            </div>
            <div className="p-2.5 rounded-lg bg-amber-600/20 text-amber-400 border border-amber-500/30">
              <Flame className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-400">
            Set: <span className="text-slate-200 font-mono font-bold">545.0 °C</span> | Press: <span className="text-sky-400 font-mono">{telemetry.boiler_pressure} Bar</span>
          </div>
        </div>

        {/* Card 4: Bearing Vibration */}
        <div className="industrial-card p-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs text-slate-400 font-semibold">Turbine Vibration RMS</p>
              <h3 className="text-2xl font-bold text-purple-400 mt-1">{telemetry.turbine_vibration} <span className="text-xs font-normal text-slate-400">mm/s</span></h3>
            </div>
            <div className="p-2.5 rounded-lg bg-purple-600/20 text-purple-400 border border-purple-500/30">
              <Activity className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-3 text-xs text-slate-400">
            Speed: <span className="text-slate-200 font-mono">{telemetry.turbine_rpm} RPM</span> | ISO 10816
          </div>
        </div>
      </div>

      {/* Main Realtime Telemetry Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="industrial-card p-5">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-bold text-slate-100">Live Power Output Trend (MW)</h4>
            <span className="text-xs text-sky-400 font-mono">0.5s Scan Rate</span>
          </div>
          <ReactECharts option={generationChartOption} style={{ height: '230px' }} />
        </div>

        <div className="industrial-card p-5">
          <div className="flex justify-between items-center mb-2">
            <h4 className="text-sm font-bold text-slate-100">Boiler Temp & Steam Pressure Dynamics</h4>
            <span className="text-xs text-amber-400 font-mono">Closed Loop</span>
          </div>
          <ReactECharts option={boilerChartOption} style={{ height: '230px' }} />
        </div>
      </div>

      {/* Plant Asset Health & Operational Matrix */}
      <div className="industrial-card p-6">
        <h4 className="text-sm font-bold text-slate-100 mb-4">Asset Operational Matrix</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-lg bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
              TRB
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-slate-200">Steam Turbine Assembly 01</p>
              <p className="text-[11px] text-slate-400 font-mono">3000 RPM | Vib: {telemetry.turbine_vibration} mm/s</p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '94.5%' }} />
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-400 font-mono">94.5%</span>
          </div>

          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-lg bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold">
              BLR
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-slate-200">Boiler Unit Alpha</p>
              <p className="text-[11px] text-slate-400 font-mono">{telemetry.boiler_temp}°C | {telemetry.boiler_pressure} Bar</p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: '98.2%' }} />
              </div>
            </div>
            <span className="text-xs font-bold text-amber-400 font-mono">98.2%</span>
          </div>

          <div className="bg-slate-900 p-4 rounded-lg border border-slate-800 flex items-center space-x-4">
            <div className="w-10 h-10 rounded-lg bg-sky-600/20 border border-sky-500/40 flex items-center justify-center text-sky-400 font-bold">
              PMP
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-slate-200">Boiler Feed Water Pump A</p>
              <p className="text-[11px] text-slate-400 font-mono">Discharge: {telemetry.feed_pump_pressure} Bar</p>
              <div className="w-full bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div className="bg-sky-500 h-full rounded-full" style={{ width: '87.4%' }} />
              </div>
            </div>
            <span className="text-xs font-bold text-sky-400 font-mono">87.4%</span>
          </div>
        </div>
      </div>
    </div>
  );
};
