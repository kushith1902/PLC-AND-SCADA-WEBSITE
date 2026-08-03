import React, { useState } from 'react';
import { BookOpen, GraduationCap, X, CheckCircle, Cpu, Server, Brain, Activity, HelpCircle, Layers } from 'lucide-react';

interface FresherGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FresherGuideModal: React.FC<FresherGuideModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'concepts' | 'viva' | 'architecture'>('concepts');

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#1E293B] border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-4 bg-slate-900 border-b border-slate-700 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-blue-600/20 text-blue-400 rounded-lg border border-blue-500/30">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Fresher Engineering Guide & Viva Preparation</h2>
              <p className="text-xs text-slate-400">Project Explanation | Core Automation Concepts | Viva Q&A Guide</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex border-b border-slate-700 bg-slate-900/50 px-4 text-xs font-semibold text-slate-400">
          <button
            onClick={() => setActiveTab('concepts')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'concepts'
                ? 'border-blue-500 text-blue-400 font-bold'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            Core Concepts Explained
          </button>
          <button
            onClick={() => setActiveTab('viva')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'viva'
                ? 'border-blue-500 text-blue-400 font-bold'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            Interview & Viva Q&A Guide
          </button>
          <button
            onClick={() => setActiveTab('architecture')}
            className={`py-3 px-4 border-b-2 transition ${
              activeTab === 'architecture'
                ? 'border-blue-500 text-blue-400 font-bold'
                : 'border-transparent hover:text-slate-200'
            }`}
          >
            Project System Architecture
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-xs text-slate-300 custom-scrollbar flex-1">
          
          {activeTab === 'concepts' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <h3 className="font-bold text-blue-400 text-sm flex items-center space-x-2">
                    <Cpu className="w-4 h-4" />
                    <span>What is a PLC? (Programmable Logic Controller)</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    A industrial digital computer adapted for control of manufacturing processes (e.g., thermal power plant boilers). It continuously reads input sensors, executes custom ladder logic programs, and toggles output actuators (pumps, valves).
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <h3 className="font-bold text-emerald-400 text-sm flex items-center space-x-2">
                    <Activity className="w-4 h-4" />
                    <span>What is SCADA?</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Supervisory Control and Data Acquisition system. It provides graphical HMI (Human Machine Interface) visualization, live telemetry monitoring, alarm management, and historical data logging for plant operators.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <h3 className="font-bold text-purple-400 text-sm flex items-center space-x-2">
                    <Server className="w-4 h-4" />
                    <span>OPC UA vs Modbus TCP</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    <strong>Modbus TCP:</strong> Simple master-slave register-based protocol (Holding registers, Coils).<br/>
                    <strong>OPC UA:</strong> Modern Industry 4.0 object-oriented secure protocol supporting encryption and complex data structures.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <h3 className="font-bold text-amber-400 text-sm flex items-center space-x-2">
                    <Brain className="w-4 h-4" />
                    <span>AI Predictive Maintenance & Vibration FFT</span>
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    Instead of waiting for equipment to break, machine learning models analyze continuous vibration FFT (Fast Fourier Transform) spectrums to detect bearing outer race (BPFO) defects early and estimate Remaining Useful Life (RUL).
                  </p>
                </div>

              </div>
            </div>
          )}

          {activeTab === 'viva' && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-slate-100">Top Viva / Interview Questions & Answers</h3>

              <div className="space-y-3">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <p className="font-bold text-blue-400">Q1: How does the backend communicate with the frontend in real time?</p>
                  <p className="text-slate-300">
                    <strong>A:</strong> We use WebSockets (`ws://localhost:8000/ws/telemetry`). The FastAPI backend runs an asynchronous background loop polling PLC tags every 0.5 seconds and broadcasting telemetry payloads to all connected React clients.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <p className="font-bold text-blue-400">Q2: How is the 3D Digital Twin rendered?</p>
                  <p className="text-slate-300">
                    <strong>A:</strong> It uses Three.js (WebGL rendering). The meshes (turbine rotor, boiler tower, generator) are synchronized with live sensor values to update rotation speed, thermal color gradients, and vibration harmonic oscillations in real time.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <p className="font-bold text-blue-400">Q3: How does ISA-18.2 Alarm Management work?</p>
                  <p className="text-slate-300">
                    <strong>A:</strong> ISA-18.2 is the global industrial standard for alarm systems. It defines alarm states: Active (Unacknowledged), Acknowledged, Shelved, and Cleared, preventing operator alarm fatigue.
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'architecture' && (
            <div className="space-y-4 font-mono text-xs">
              <h3 className="text-sm font-bold font-sans text-slate-100">Full System Stack Overview</h3>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-blue-400 font-bold">1. Telemetry Data Generation & Physics Engine</p>
                <p className="text-slate-400">`backend/physics_engine.py` models thermodynamic equations for 500MW boiler pressure, steam drum levels, turbine RPM, and bearing vibration.</p>
                
                <p className="text-emerald-400 font-bold mt-3">2. Industrial Protocol Layer</p>
                <p className="text-slate-400">`backend/plc_gateway.py` maps Siemens S7 DB blocks, Modbus TCP holding registers (40001), OPC UA node IDs, and MQTT topics.</p>
                
                <p className="text-purple-400 font-bold mt-3">3. AI Anomaly & RUL Model</p>
                <p className="text-slate-400">`backend/ai_engine.py` computes anomaly scores, RUL hours, and 128-point vibration FFT frequency spectrums.</p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900 border-t border-slate-700 flex justify-between items-center">
          <span className="text-xs text-slate-400">Built as a B.Tech / M.Tech / Fresher Portfolio Project</span>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition"
          >
            Got It! Close Guide
          </button>
        </div>

      </div>
    </div>
  );
};
