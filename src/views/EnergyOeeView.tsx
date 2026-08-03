import React from 'react';
import ReactECharts from 'echarts-for-react';
import { Zap, ShieldCheck, PieChart, TrendingDown, Leaf, Flame, Activity } from 'lucide-react';
import { TelemetryData } from '../types/scada';

interface EnergyOeeViewProps {
  telemetry: TelemetryData;
}

export const EnergyOeeView: React.FC<EnergyOeeViewProps> = ({ telemetry }) => {
  // Energy Losses Waterfall Chart Options
  const waterfallOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { top: 30, right: 20, bottom: 30, left: 50 },
    xAxis: {
      type: 'category',
      data: ['Ideal Output', 'Unplanned Trip', 'Reduced Load', 'Boiler Heat Loss', 'Auxiliary Power', 'Net Generation'],
      axisLine: { lineStyle: { color: '#475569' } },
      axisLabel: { color: '#94a3b8', fontSize: 10 }
    },
    yAxis: {
      type: 'value',
      name: 'Power (MW)',
      axisLine: { lineStyle: { color: '#475569' } },
      splitLine: { lineStyle: { color: 'rgba(51, 65, 85, 0.4)' } },
      axisLabel: { color: '#94a3b8' }
    },
    series: [
      {
        name: 'Invisible Offset',
        type: 'bar',
        stack: 'total',
        itemStyle: { borderColor: 'transparent', color: 'transparent' },
        data: [0, 492, 485, 470, 455, 0]
      },
      {
        name: 'MW Contribution / Loss',
        type: 'bar',
        stack: 'total',
        label: { show: true, position: 'top', color: '#f8fafc' },
        data: [
          { value: 500, itemStyle: { color: '#2563eb' } },
          { value: -8, itemStyle: { color: '#ef4444' } },
          { value: -7, itemStyle: { color: '#f59e0b' } },
          { value: -15, itemStyle: { color: '#f97316' } },
          { value: -15, itemStyle: { color: '#06b6d4' } },
          { value: telemetry.generator_mw, itemStyle: { color: '#22c55e' } }
        ]
      }
    ]
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Zap className="w-5 h-5 text-amber-400" />
            <span>PLANT ENERGY MANAGEMENT & OEE PERFORMANCE ANALYTICS</span>
          </h2>
          <p className="text-xs text-slate-400">
            Heat Balance Metrics | Specific Fuel Consumption | Loss Waterfall Decomposition
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 text-emerald-400 text-xs font-mono font-bold">
          SPECIFIC COAL: 0.54 kg/kWh (Optimal)
        </div>
      </div>

      {/* OEE Breakdown Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
          <p className="text-xs text-slate-400">Overall OEE</p>
          <h3 className="text-3xl font-black text-emerald-400 mt-1">{telemetry.plant_oee}%</h3>
          <p className="text-[10px] text-slate-500 mt-1">World Class Benchmark &gt; 85%</p>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
          <p className="text-xs text-slate-400">Availability Factor</p>
          <h3 className="text-3xl font-black text-blue-400 mt-1">99.2%</h3>
          <p className="text-[10px] text-slate-500 mt-1">Planned Outages excluded</p>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
          <p className="text-xs text-slate-400">Performance Efficiency</p>
          <h3 className="text-3xl font-black text-purple-400 mt-1">98.5%</h3>
          <p className="text-[10px] text-slate-500 mt-1">Rated 500MW capacity</p>
        </div>
        <div className="glass-panel p-4 rounded-xl border border-slate-800 text-center">
          <p className="text-xs text-slate-400">Quality / Heat Rate</p>
          <h3 className="text-3xl font-black text-amber-400 mt-1">98.8%</h3>
          <p className="text-[10px] text-slate-500 mt-1">8850 kJ/kWh Heat Rate</p>
        </div>
      </div>

      {/* Main Charts & Environmental Indicators */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <TrendingDown className="w-4 h-4 text-amber-400" />
              <span>Plant Power Loss Waterfall Decomposition (MW)</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">Gross to Net Generation</span>
          </div>
          <ReactECharts option={waterfallOption} style={{ height: '260px' }} />
        </div>

        {/* Energy & Carbon Metrics Sidebar */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Leaf className="w-4 h-4 text-emerald-400" />
            <span>Sustainability & Heat Balance</span>
          </h3>

          <div className="space-y-3 text-xs font-mono">
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">CARBON EMISSION RATE</span>
              <span className="text-xl font-bold text-white">412.5 <span className="text-xs text-slate-400 font-normal">Tons CO₂/hr</span></span>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">POWER FACTOR</span>
              <span className="text-xl font-bold text-emerald-400">{telemetry.power_factor} <span className="text-xs text-slate-400 font-normal">LAGGING</span></span>
            </div>
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800">
              <span className="text-slate-400 block text-[10px]">CONDENSER VACUUM LOSS</span>
              <span className="text-xl font-bold text-cyan-400">{telemetry.condenser_vacuum} <span className="text-xs text-slate-400 font-normal">kPa</span></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
