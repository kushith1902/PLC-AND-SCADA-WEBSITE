import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Sidebar, NavTab } from './components/Sidebar';

import { HomeDashboard } from './views/HomeDashboard';
import { LiveScadaMimic } from './views/LiveScadaMimic';
import { DigitalTwinView } from './views/DigitalTwinView';
import { PlcMonitorView } from './views/PlcMonitorView';
import { AiPredictiveView } from './views/AiPredictiveView';
import { EnergyOeeView } from './views/EnergyOeeView';
import { AlarmsCenterView } from './views/AlarmsCenterView';
import { EquipmentCatalogView } from './views/EquipmentCatalogView';
import { ReportsView } from './views/ReportsView';
import { UserManagementView } from './views/UserManagementView';
import { SettingsView } from './views/SettingsView';

import { UserRole, TelemetryData, PLCDevice, AIPrediction } from './types/scada';
import { telemetryService } from './services/telemetryService';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [currentRole, setCurrentRole] = useState<UserRole>('Operator');
  const [darkMode, setDarkMode] = useState<boolean>(true);

  // Telemetry State
  const [telemetry, setTelemetry] = useState<TelemetryData>(telemetryService['currentData'].telemetry);
  const [plcDevices, setPlcDevices] = useState<Record<string, PLCDevice>>(telemetryService['currentData'].plc_devices);
  const [aiPredictions, setAiPredictions] = useState<Record<string, AIPrediction>>(telemetryService['currentData'].ai_predictions);

  useEffect(() => {
    const unsubscribe = telemetryService.subscribe((payload) => {
      setTelemetry(payload.telemetry);
      setPlcDevices(payload.plc_devices);
      setAiPredictions(payload.ai_predictions);
    });
    return unsubscribe;
  }, []);

  const activeAlarmsCount = 2; // Critical + Warning

  return (
    <div className={`min-h-screen bg-[#0B1120] text-slate-100 flex flex-col font-sans ${darkMode ? 'dark' : ''}`}>
      {/* Top Navbar */}
      <Navbar
        currentRole={currentRole}
        onRoleChange={setCurrentRole}
        activeAlarmsCount={activeAlarmsCount}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
      />

      <div className="flex flex-1 relative">
        {/* Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          activeAlarmsCount={activeAlarmsCount}
        />

        {/* Main Content Area */}
        <main
          className={`flex-1 transition-all duration-300 p-6 ${
            sidebarCollapsed ? 'ml-16' : 'ml-64'
          }`}
        >
          {activeTab === 'dashboard' && (
            <HomeDashboard
              telemetry={telemetry}
              userRole={currentRole}
              onNavigateTab={setActiveTab}
            />
          )}

          {activeTab === 'scada' && (
            <LiveScadaMimic
              telemetry={telemetry}
              userRole={currentRole}
            />
          )}

          {activeTab === 'twin' && (
            <DigitalTwinView
              telemetry={telemetry}
            />
          )}

          {activeTab === 'plc' && (
            <PlcMonitorView
              plcDevices={plcDevices}
            />
          )}

          {activeTab === 'ai' && (
            <AiPredictiveView
              aiPredictions={aiPredictions}
            />
          )}

          {activeTab === 'energy' && (
            <EnergyOeeView
              telemetry={telemetry}
            />
          )}

          {activeTab === 'alarms' && (
            <AlarmsCenterView
              userRole={currentRole}
            />
          )}

          {activeTab === 'equipment' && (
            <EquipmentCatalogView
              telemetry={telemetry}
            />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}

          {activeTab === 'users' && (
            <UserManagementView
              currentRole={currentRole}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsView />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
