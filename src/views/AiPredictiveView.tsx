import React, { useState } from 'react';
import ReactECharts from 'echarts-for-react';
import { 
  Brain, AlertTriangle, ShieldCheck, Activity, Clock, ChevronRight, 
  HelpCircle, Wrench, CheckCircle2 
} from 'lucide-react';
import { AIPrediction } from '../types/scada';

interface AiPredictiveViewProps {
  aiPredictions: Record<string, AIPrediction>;
}

export const AiPredictiveView: React.FC<AiPredictiveViewProps> = ({ aiPredictions }) => {
  const [selectedAssetKey, setSelectedAssetKey] = useState<string>('TRB-01');

  const selectedAsset = aiPredictions[selectedAssetKey] || Object.values(aiPredictions)[0];

  // Vibration FFT Spectrum ECharts Option
  const fftChartOption = {
    backgroundColor: 'transparent',
    tooltip: { trigger: 'axis' },
    grid: { top: 30, right: 20, bottom: 30, left: 50 },
    xAxis: {
      type: 'category',
      name: 'Frequency (Hz)',
      data: Array.from({ length: 50 }, (_, i) => `${(i * 10)}Hz`),
      axisLine: { lineStyle: { color: '#475569' } },
      axisLabel: { color: '#94a3b8' }
    },
    yAxis: {
      type: 'value',
      name: 'Amplitude (mm/s)',
      axisLine: { lineStyle: { color: '#475569' } },
      splitLine: { lineStyle: { color: 'rgba(51, 65, 85, 0.4)' } },
      axisLabel: { color: '#94a3b8' }
    },
    series: [
      {
        name: 'Vibration Amplitude',
        type: 'bar',
        data: Array.from({ length: 50 }, (_, i) => {
          if (i === 5) return 0.85; // 1X RPM (50Hz)
          if (i === 10) return 0.32; // 2X Harmonics (100Hz)
          if (i === 14) return 0.48; // BPFO Fault Peak (140Hz)
          return Math.random() * 0.05 + 0.01;
        }),
        itemStyle: {
          color: (params: any) => {
            if (params.dataIndex === 14) return '#ef4444'; // BPFO Red
            if (params.dataIndex === 5) return '#2563eb';
            return '#38bdf8';
          }
        }
      }
    ]
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Brain className="w-5 h-5 text-purple-400" />
            <span>AI PREDICTIVE MAINTENANCE & EXPLAINABLE AI (XAI)</span>
          </h2>
          <p className="text-xs text-slate-400">
            Isolation Forest Anomaly Engine | RUL Degradation Trajectories | Vibration FFT Diagnostics
          </p>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-purple-950/60 border border-purple-500/30 text-purple-400 text-xs font-mono font-bold">
          MODEL ACCURACY: 98.4% (XGBoost + Autoencoder)
        </div>
      </div>

      {/* Asset Predictive RUL Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {Object.entries(aiPredictions).map(([code, pred]) => (
          <button
            key={code}
            onClick={() => setSelectedAssetKey(code)}
            className={`text-left p-4 rounded-2xl border transition-all ${
              selectedAssetKey === code
                ? 'bg-purple-600/10 border-purple-500 shadow-lg shadow-purple-500/10'
                : 'glass-panel border-slate-800 hover:border-slate-700'
            }`}
          >
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-bold text-slate-100">{pred.name}</span>
              <span className={`px-2 py-0.5 rounded text-[10px] font-bold border ${
                pred.risk_level === 'Low'
                  ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
                  : 'bg-amber-500/20 text-amber-400 border-amber-500/30'
              }`}>
                {pred.risk_level} Risk
              </span>
            </div>

            <div className="mt-3 space-y-1">
              <p className="text-[10px] text-slate-400">Remaining Useful Life (RUL)</p>
              <h4 className="text-xl font-black text-white">{pred.rul_hours} <span className="text-xs font-normal text-slate-400">Hours</span></h4>
            </div>

            <div className="mt-3 pt-2 border-t border-slate-800 flex justify-between items-center text-xs">
              <span className="text-slate-400">Health: <strong className="text-purple-400">{pred.health_score}%</strong></span>
              <span className="text-slate-500 text-[10px]">Code: {code}</span>
            </div>
          </button>
        ))}
      </div>

      {/* Detailed Diagnostics Section for Selected Asset */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Explainable AI (XAI) Feature Attribution */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <HelpCircle className="w-4 h-4 text-purple-400" />
              <span>Explainable AI (XAI) Feature Importance</span>
            </h3>
            <span className="text-xs text-slate-400 font-mono">SHAP Contribution Analysis</span>
          </div>

          <p className="text-xs text-slate-400">
            Decomposition of sensor parameters driving the predictive failure risk for <strong className="text-slate-200">{selectedAsset.name}</strong>:
          </p>

          <div className="space-y-3">
            {selectedAsset.xai_feature_importance.map((feat, idx) => (
              <div key={idx} className="space-y-1 text-xs">
                <div className="flex justify-between text-slate-300">
                  <span>{feat.feature} (<span className="text-purple-400 font-mono">{feat.current_val}</span>)</span>
                  <span className="font-bold font-mono">{(feat.importance * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-gradient-to-r from-purple-600 to-blue-500 h-full rounded-full" 
                    style={{ width: `${feat.importance * 100}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 bg-purple-950/40 rounded-xl border border-purple-800/50 text-xs text-purple-200 flex items-start space-x-2">
            <Wrench className="w-4 h-4 text-purple-400 flex-shrink-0 mt-0.5" />
            <div>
              <strong className="block text-slate-100">AI Actionable Recommendation:</strong>
              <p className="text-slate-300 text-[11px] mt-0.5">{selectedAsset.recommendation}</p>
            </div>
          </div>
        </div>

        {/* Realtime Vibration FFT Spectrum */}
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-100 flex items-center space-x-2">
              <Activity className="w-4 h-4 text-blue-400" />
              <span>Bearing Vibration FFT Frequency Spectrum</span>
            </h3>
            <span className="text-xs text-red-400 font-mono">BPFO Defect @ 140Hz</span>
          </div>

          <ReactECharts option={fftChartOption} style={{ height: '230px' }} />

          <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-mono">
            <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-slate-500 block">1X RPM Peak</span>
              <span className="text-blue-400 font-bold">50 Hz (0.85 mm/s)</span>
            </div>
            <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-slate-500 block">2X Harmonic</span>
              <span className="text-sky-400 font-bold">100 Hz (0.32 mm/s)</span>
            </div>
            <div className="p-2 bg-slate-900 rounded-lg border border-slate-800">
              <span className="text-slate-500 block">Outer Race (BPFO)</span>
              <span className="text-red-400 font-bold">140 Hz (0.48 mm/s)</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
