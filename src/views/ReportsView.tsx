import React, { useState } from 'react';
import { FileText, Download, Printer, CheckCircle, Calendar } from 'lucide-react';

export const ReportsView: React.FC = () => {
  const [reportType, setReportType] = useState<string>('Daily_Shift');

  const handleDownloadCSV = () => {
    window.open(`http://localhost:8000/api/v1/reports/download?format=csv&report_type=${reportType}`, '_blank');
  };

  const handlePrintPDF = () => {
    window.open(`http://localhost:8000/api/v1/reports/download?format=pdf&report_type=${reportType}`, '_blank');
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <FileText className="w-5 h-5 text-blue-400" />
            <span>INDUSTRIAL COMPLIANCE & SHIFT REPORTING CENTER</span>
          </h2>
          <p className="text-xs text-slate-400">
            Automated PDF Generation | CSV Telemetry Data Export | Compliance Audits
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <h3 className="text-sm font-bold text-slate-100">Select Report Type</h3>

          <div className="space-y-2">
            {[
              { id: 'Daily_Shift', label: 'Daily Operations Shift Log', desc: 'Generation MW, Coal consumption, OEE' },
              { id: 'Energy_Audit', label: 'Energy & Loss Audit', desc: 'Heat rate, specific fuel, carbon footprint' },
              { id: 'Maintenance_Log', label: 'Predictive Maintenance Log', desc: 'RUL, bearing vibration FFT, work orders' },
              { id: 'Alarm_History', label: 'ISA-18.2 Alarm History', desc: 'Critical trip events & acknowledgements' },
            ].map(r => (
              <button
                key={r.id}
                onClick={() => setReportType(r.id)}
                className={`w-full text-left p-3 rounded-xl border transition ${
                  reportType === r.id
                    ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                    : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <p className="text-xs font-bold">{r.label}</p>
                <p className="text-[10px] text-slate-400 mt-0.5">{r.desc}</p>
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              onClick={handleDownloadCSV}
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 flex items-center justify-center space-x-2 transition"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV Data</span>
            </button>

            <button
              onClick={handlePrintPDF}
              className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold rounded-xl flex items-center justify-center space-x-2 transition"
            >
              <Printer className="w-4 h-4 text-purple-400" />
              <span>Generate PDF Report</span>
            </button>
          </div>
        </div>

        {/* Report Preview */}
        <div className="md:col-span-2 glass-panel p-6 rounded-2xl border border-slate-800 font-mono text-xs space-y-4">
          <div className="flex justify-between items-center pb-3 border-b border-slate-800">
            <div>
              <h4 className="text-sm font-bold text-slate-100 uppercase">PREVIEW: {reportType} REPORT</h4>
              <p className="text-[10px] text-slate-400">Generated: 2026-08-03 | Plant Unit 1</p>
            </div>
            <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
              READY FOR PRINT
            </span>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-900 space-y-3 text-slate-300">
            <p className="text-blue-400 font-bold">1. OPERATIONAL SUMMARY</p>
            <p>Total Generation: 492.5 MW (Target: 500.0 MW)</p>
            <p>Boiler Heat Efficiency: 94.2%</p>
            <p>Specific Coal Consumption: 0.54 kg/kWh</p>

            <p className="text-purple-400 font-bold mt-4">2. PREDICTIVE MAINTENANCE DIAGNOSTICS</p>
            <p>Steam Turbine TRB-01: RUL 1840 Hours | Health 94.5%</p>
            <p>Boiler Feed Pump PMP-01A: RUL 640 Hours | Health 87.4% (Seal Check Due)</p>
          </div>
        </div>
      </div>
    </div>
  );
};
