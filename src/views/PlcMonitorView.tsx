import React, { useState } from 'react';
import { 
  Server, Cpu, Activity, Database, CheckCircle2, AlertTriangle, 
  Search, RefreshCw, Layers, ShieldCheck 
} from 'lucide-react';
import { PLCDevice } from '../types/scada';

interface PlcMonitorViewProps {
  plcDevices: Record<string, PLCDevice>;
}

export const PlcMonitorView: React.FC<PlcMonitorViewProps> = ({ plcDevices }) => {
  const [selectedDeviceKey, setSelectedDeviceKey] = useState<string>('PLC_SIEMENS_S7_1500');
  const [searchTerm, setSearchTerm] = useState<string>('');

  const selectedDevice = plcDevices[selectedDeviceKey] || Object.values(plcDevices)[0];

  const filteredTags = (selectedDevice?.tags || []).filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (t.address && t.address.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (t.node_id && t.node_id.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Server className="w-5 h-5 text-blue-400" />
            <span>INDUSTRIAL PLC & PROTOCOL TELEMETRY MONITOR</span>
          </h2>
          <p className="text-xs text-slate-400">
            Real-time Hardware Driver Diagnostics | Siemens S7, Modbus TCP, OPC UA, MQTT
          </p>
        </div>
        <div className="flex items-center space-x-2 text-xs font-mono text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1.5 rounded-lg">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>SCAN CYCLE: OPTIMAL (3.8ms avg)</span>
        </div>
      </div>

      {/* PLC Hardware Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {Object.entries(plcDevices).map(([key, dev]) => (
          <button
            key={key}
            onClick={() => setSelectedDeviceKey(key)}
            className={`text-left p-4 rounded-2xl border transition-all ${
              selectedDeviceKey === key
                ? 'bg-blue-600/10 border-blue-500 shadow-lg shadow-blue-500/10'
                : 'glass-panel border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-slate-100 truncate">{dev.name}</span>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                {dev.status}
              </span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-400 font-mono">
              <p>IP / Endpoint: <span className="text-slate-200">{dev.ip}</span></p>
              <p>Protocol: <span className="text-blue-400">{dev.protocol}</span></p>
              <div className="flex justify-between pt-1 border-t border-slate-800 text-[11px]">
                <span>Scan: <strong className="text-white">{dev.scan_time_ms} ms</strong></span>
                <span>Rate: <strong className="text-white">{dev.packets_sec} pkt/s</strong></span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Tag Inspector Table */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h3 className="text-sm font-bold text-slate-100">Live Tag Register Inspector</h3>
            <p className="text-xs text-slate-400 font-mono">Device: {selectedDevice.name} ({selectedDevice.protocol})</p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search tag name, register (DB10, 40001)..."
              className="w-full bg-slate-900 text-xs text-slate-200 pl-9 pr-4 py-2 rounded-xl border border-slate-800 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <th className="p-3">Register / Node ID</th>
                <th className="p-3">Tag Name</th>
                <th className="p-3">Data Type</th>
                <th className="p-3">Live Raw Value</th>
                <th className="p-3">Quality</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredTags.map((tag, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40 transition">
                  <td className="p-3 text-blue-400 font-bold">
                    {tag.address || tag.node_id || tag.topic || `REG_${idx}`}
                  </td>
                  <td className="p-3 text-slate-200 font-semibold">{tag.name}</td>
                  <td className="p-3 text-slate-400">{tag.type}</td>
                  <td className="p-3 font-bold text-emerald-400">
                    {typeof tag.raw_val === 'boolean'
                      ? (tag.raw_val ? 'TRUE (1)' : 'FALSE (0)')
                      : String(tag.raw_val)}
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                      GOOD (0x00)
                    </span>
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
