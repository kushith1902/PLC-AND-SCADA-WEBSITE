import React from 'react';
import { 
  LayoutDashboard, Activity, Box, Server, Brain, Zap, 
  AlertTriangle, HardDrive, FileText, Users, Settings, ChevronLeft, ChevronRight 
} from 'lucide-react';

export type NavTab = 
  | 'dashboard'
  | 'scada'
  | 'twin'
  | 'plc'
  | 'ai'
  | 'energy'
  | 'alarms'
  | 'equipment'
  | 'reports'
  | 'users'
  | 'settings';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  activeAlarmsCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  collapsed,
  onToggleCollapse,
  activeAlarmsCount
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Home Dashboard', icon: LayoutDashboard },
    { id: 'scada', label: 'Live SCADA Mimic', icon: Activity, badge: 'HMI' },
    { id: 'twin', label: '3D Digital Twin', icon: Box, badge: '3D' },
    { id: 'plc', label: 'PLC Devices & Tags', icon: Server },
    { id: 'ai', label: 'AI Predictive Maint.', icon: Brain, badge: 'AI' },
    { id: 'energy', label: 'Energy & OEE', icon: Zap },
    { id: 'alarms', label: 'Alarm Center', icon: AlertTriangle, count: activeAlarmsCount },
    { id: 'equipment', label: 'Equipment Catalog', icon: HardDrive },
    { id: 'reports', label: 'Reports & Audits', icon: FileText },
    { id: 'users', label: 'User Management', icon: Users },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <aside 
      className={`fixed left-0 top-16 bottom-0 z-30 bg-[#0F172A] border-r border-slate-800 transition-all duration-300 flex flex-col justify-between ${
        collapsed ? 'w-16' : 'w-60'
      }`}
    >
      {/* Navigation Links */}
      <div className="py-3 px-2 space-y-1 overflow-y-auto custom-scrollbar flex-1">
        {menuItems.map(item => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onSelectTab(item.id as NavTab)}
              className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? 'bg-sky-600/20 text-sky-400 border border-sky-500/40 font-bold'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-transparent'
              }`}
              title={collapsed ? item.label : undefined}
            >
              <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
              
              {!collapsed && (
                <span className="flex-1 text-left truncate">{item.label}</span>
              )}

              {!collapsed && item.badge && (
                <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-sky-400 border border-slate-700">
                  {item.badge}
                </span>
              )}

              {!collapsed && item.count !== undefined && item.count > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-red-600 text-white">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Collapse Toggle */}
      <div className="p-2 border-t border-slate-800">
        <button
          onClick={onToggleCollapse}
          className="w-full flex items-center justify-center p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white transition"
        >
          {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        </button>
      </div>
    </aside>
  );
};
