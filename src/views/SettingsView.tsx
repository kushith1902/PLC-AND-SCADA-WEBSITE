import React from 'react';
import { Settings, Shield, Server, Database, Key, Wifi } from 'lucide-react';

export const SettingsView: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Settings className="w-5 h-5 text-blue-400" />
            <span>SYSTEM & PROTOCOL CONFIGURATION</span>
          </h2>
          <p className="text-xs text-slate-400">
            Industrial Gateway Settings | OPC UA Security Endpoints | Database Parameters
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Server className="w-4 h-4 text-blue-400" />
            <span>PLC Gateway Communications</span>
          </h3>

          <div className="space-y-3 text-xs font-mono">
            <div>
              <label className="text-slate-400 block mb-1">Siemens S7 Protocol Endpoint</label>
              <input type="text" defaultValue="192.168.1.100:102 (Rack 0, Slot 1)" className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">Modbus TCP Host & Port</label>
              <input type="text" defaultValue="192.168.1.102:502 (Unit ID 1)" className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-200" />
            </div>
            <div>
              <label className="text-slate-400 block mb-1">OPC UA Endpoint URI</label>
              <input type="text" defaultValue="opc.tcp://192.168.1.120:4840" className="w-full bg-slate-900 border border-slate-800 p-2 rounded-lg text-slate-200" />
            </div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
            <Shield className="w-4 h-4 text-purple-400" />
            <span>Cybersecurity Policies</span>
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center p-3 bg-slate-900 rounded-xl border border-slate-800">
              <div>
                <p className="font-bold text-slate-200">OPC UA Security Policy</p>
                <p className="text-[10px] text-slate-400">Basic256Sha256 / SignAndEncrypt</p>
              </div>
              <span className="text-emerald-400 font-bold text-xs">ENFORCED</span>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-900 rounded-xl border border-slate-800">
              <div>
                <p className="font-bold text-slate-200">TLS 1.3 Transport Encryption</p>
                <p className="text-[10px] text-slate-400">HTTPS & Secure WebSockets (wss://)</p>
              </div>
              <span className="text-emerald-400 font-bold text-xs">ACTIVE</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
