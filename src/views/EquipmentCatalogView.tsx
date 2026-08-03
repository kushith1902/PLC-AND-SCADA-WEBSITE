import React, { useState } from 'react';
import { HardDrive, Activity, Wrench, ShieldCheck, Flame, Zap, Search } from 'lucide-react';
import { TelemetryData } from '../types/scada';

interface EquipmentCatalogViewProps {
  telemetry: TelemetryData;
}

export const EquipmentCatalogView: React.FC<EquipmentCatalogViewProps> = ({ telemetry }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  const assets = [
    { code: 'TRB-01', name: 'Steam Turbine Assembly', cat: 'Turbine', health: 94.5, hrs: 1840, status: 'Running', icon: Activity },
    { code: 'BLR-01', name: 'Boiler Unit Alpha', cat: 'Boiler', health: 98.2, hrs: 3200, status: 'Running', icon: Flame },
    { code: 'GEN-01', name: 'Electrical Generator 500MW', cat: 'Generator', health: 99.1, hrs: 4120, status: 'Running', icon: Zap },
    { code: 'PMP-01A', name: 'Boiler Feed Water Pump A', cat: 'Pump', health: 87.4, hrs: 640, status: 'Running', icon: HardDrive },
    { code: 'PMP-01B', name: 'Boiler Feed Water Pump B', cat: 'Pump', health: 92.0, hrs: 1200, status: 'Running', icon: HardDrive },
    { code: 'FAN-ID-02', name: 'Induced Draft Fan 02', cat: 'Fan', health: 91.0, hrs: 1250, status: 'Running', icon: Activity },
  ];

  const filteredAssets = assets.filter(a => selectedCategory === 'ALL' || a.cat.toUpperCase() === selectedCategory);

  return (
    <div className="space-y-6 pb-12">
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <HardDrive className="w-5 h-5 text-blue-400" />
            <span>THERMAL PLANT EQUIPMENT & ASSET CATALOG</span>
          </h2>
          <p className="text-xs text-slate-400">
            Asset Hierarchy | Maintenance Schedules | Real-time Health Diagnostics
          </p>
        </div>

        <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
          {['ALL', 'TURBINE', 'BOILER', 'GENERATOR', 'PUMP', 'FAN'].map(c => (
            <button
              key={c}
              onClick={() => setSelectedCategory(c)}
              className={`px-3 py-1 rounded-lg font-bold transition ${
                selectedCategory === c ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {filteredAssets.map(asset => {
          const Icon = asset.icon;
          return (
            <div key={asset.code} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center space-x-3">
                  <div className="p-2.5 bg-blue-600/20 text-blue-400 rounded-xl border border-blue-500/30">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-100">{asset.name}</h3>
                    <span className="text-xs text-blue-400 font-mono">{asset.code}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  {asset.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs text-slate-400 pt-2 border-t border-slate-800">
                <div className="flex justify-between">
                  <span>Health Score:</span>
                  <span className="text-emerald-400 font-bold font-mono">{asset.health}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Predictive RUL:</span>
                  <span className="text-blue-400 font-bold font-mono">{asset.hrs} Hours</span>
                </div>
              </div>

              <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${asset.health}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
