import React, { useState } from 'react';
import { 
  AlertTriangle, ShieldAlert, CheckCircle2, Volume2, VolumeX, 
  Search, Filter, Clock, Check, EyeOff 
} from 'lucide-react';
import { AlarmItem, UserRole } from '../types/scada';

interface AlarmsCenterViewProps {
  userRole: UserRole;
}

export const AlarmsCenterView: React.FC<AlarmsCenterViewProps> = ({ userRole }) => {
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [filterPriority, setFilterPriority] = useState<string>('ALL');

  const [alarms, setAlarms] = useState<AlarmItem[]>([
    {
      id: 101,
      timestamp: '2026-08-03 21:40:12',
      equipment_code: 'TRB-01',
      sensor_code: 'S-VIB-TRB-01',
      priority: 'Critical',
      message: 'High Turbine Bearing Radial Vibration Exceeded Warning Threshold',
      value: 1.85,
      unit: 'mm/s',
      status: 'Active'
    },
    {
      id: 102,
      timestamp: '2026-08-03 21:35:00',
      equipment_code: 'FAN-ID-02',
      sensor_code: 'S-VIB-FAN-02',
      priority: 'Warning',
      message: 'ID Fan 02 Motor Bearing Temperature Approaching High Limit',
      value: 78.4,
      unit: '°C',
      status: 'Active'
    },
    {
      id: 103,
      timestamp: '2026-08-03 21:20:45',
      equipment_code: 'PMP-01A',
      sensor_code: 'S-PRESS-PMP-A',
      priority: 'Information',
      message: 'Boiler Feed Water Pump A Auto Recirculation Valve Cycled',
      value: 195.0,
      unit: 'Bar',
      status: 'Acknowledged',
      acknowledged_by: 'S. Varsha (Operator)'
    }
  ]);

  const handleAcknowledge = (id: number) => {
    setAlarms(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          status: 'Acknowledged',
          acknowledged_by: `S. Varsha (${userRole})`
        };
      }
      return a;
    }));
  };

  const handleShelve = (id: number) => {
    setAlarms(prev => prev.map(a => {
      if (a.id === id) {
        return { ...a, status: 'Shelved' };
      }
      return a;
    }));
  };

  const filteredAlarms = alarms.filter(a => {
    if (filterPriority !== 'ALL' && a.priority.toUpperCase() !== filterPriority) return false;
    return true;
  });

  return (
    <div className="space-y-6 pb-12">
      {/* Header Toolbar */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-500" />
            <span>ISA-18.2 INDUSTRIAL ALARM MANAGEMENT CENTER</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time Alarm Escalation | State Management (Active, Ack, Shelved) | Audit Logging
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-lg border text-xs font-bold transition flex items-center space-x-1.5 ${
              soundEnabled
                ? 'bg-red-600/20 text-red-400 border-red-500/40'
                : 'bg-slate-800 text-slate-400 border-slate-700'
            }`}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{soundEnabled ? 'AUDIO ALERTS ON' : 'MUTED'}</span>
          </button>
        </div>
      </div>

      {/* Alarm Category Summary Counters */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl border border-red-900/50 bg-red-950/20 flex justify-between items-center">
          <div>
            <p className="text-xs text-red-400 font-bold uppercase">Critical Alarms</p>
            <h3 className="text-2xl font-black text-white mt-1">1</h3>
          </div>
          <ShieldAlert className="w-8 h-8 text-red-500 animate-pulse" />
        </div>

        <div className="glass-panel p-4 rounded-xl border border-amber-900/50 bg-amber-950/20 flex justify-between items-center">
          <div>
            <p className="text-xs text-amber-400 font-bold uppercase">Warning Alarms</p>
            <h3 className="text-2xl font-black text-white mt-1">1</h3>
          </div>
          <AlertTriangle className="w-8 h-8 text-amber-500" />
        </div>

        <div className="glass-panel p-4 rounded-xl border border-blue-900/50 bg-blue-950/20 flex justify-between items-center">
          <div>
            <p className="text-xs text-blue-400 font-bold uppercase">Information Logs</p>
            <h3 className="text-2xl font-black text-white mt-1">1</h3>
          </div>
          <CheckCircle2 className="w-8 h-8 text-blue-400" />
        </div>

        <div className="glass-panel p-4 rounded-xl border border-slate-800 flex justify-between items-center">
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Monitored</p>
            <h3 className="text-2xl font-black text-white mt-1">3</h3>
          </div>
          <Clock className="w-8 h-8 text-slate-500" />
        </div>
      </div>

      {/* Main Alarms Table */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h3 className="text-sm font-bold text-slate-100">Live Active Alarm Stream</h3>

          {/* Priority Filters */}
          <div className="flex items-center space-x-1 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            {['ALL', 'CRITICAL', 'WARNING', 'INFORMATION'].map(p => (
              <button
                key={p}
                onClick={() => setFilterPriority(p)}
                className={`px-3 py-1 rounded-lg font-bold transition ${
                  filterPriority === p ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <th className="p-3">Timestamp</th>
                <th className="p-3">Priority</th>
                <th className="p-3">Asset Code</th>
                <th className="p-3">Alarm Message</th>
                <th className="p-3">Trigger Value</th>
                <th className="p-3">State</th>
                <th className="p-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredAlarms.map(alarm => (
                <tr key={alarm.id} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 text-slate-400">{alarm.timestamp}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                      alarm.priority === 'Critical'
                        ? 'bg-red-500/20 text-red-400 border-red-500/40 animate-pulse'
                        : alarm.priority === 'Warning'
                        ? 'bg-amber-500/20 text-amber-400 border-amber-500/40'
                        : 'bg-blue-500/20 text-blue-400 border-blue-500/40'
                    }`}>
                      {alarm.priority}
                    </span>
                  </td>
                  <td className="p-3 text-blue-400 font-bold">{alarm.equipment_code}</td>
                  <td className="p-3 text-slate-200">{alarm.message}</td>
                  <td className="p-3 font-bold text-amber-400">{alarm.value} {alarm.unit}</td>
                  <td className="p-3">
                    {alarm.status === 'Active' ? (
                      <span className="text-red-400 font-bold flex items-center space-x-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping" />
                        <span>UNACKNOWLEDGED</span>
                      </span>
                    ) : (
                      <span className="text-emerald-400 font-bold">
                        ACKNOWLEDGED ({alarm.acknowledged_by})
                      </span>
                    )}
                  </td>
                  <td className="p-3 text-right space-x-2">
                    {alarm.status === 'Active' && (
                      <button
                        onClick={() => handleAcknowledge(alarm.id)}
                        className="px-2.5 py-1 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-400 border border-emerald-500/40 rounded-lg font-bold text-[11px] transition"
                      >
                        Acknowledge
                      </button>
                    )}
                    <button
                      onClick={() => handleShelve(alarm.id)}
                      className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-400 rounded-lg text-[11px] transition"
                    >
                      Shelve
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
