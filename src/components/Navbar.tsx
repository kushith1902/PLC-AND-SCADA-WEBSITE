import React, { useState, useEffect } from 'react';
import { 
  Activity, Bell, Search, Sun, Moon, GraduationCap, Cpu, 
  ChevronDown, Layers, ShieldCheck 
} from 'lucide-react';
import { UserRole } from '../types/scada';
import { FresherGuideModal } from './FresherGuideModal';

interface NavbarProps {
  currentRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  activeAlarmsCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRole,
  onRoleChange,
  activeAlarmsCount,
  darkMode,
  onToggleDarkMode,
}) => {
  const [timeStr, setTimeStr] = useState<string>('');
  const [showRoleDropdown, setShowRoleDropdown] = useState<boolean>(false);
  const [showFresherGuide, setShowFresherGuide] = useState<boolean>(false);

  useEffect(() => {
    const updateTimer = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString('en-US', { hour12: false }) + ' UTC+05:30');
    };
    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, []);

  const roles: UserRole[] = [
    'Operator',
    'Shift Engineer',
    'Maintenance Engineer',
    'Electrical Engineer',
    'Instrumentation Engineer',
    'Plant Manager',
    'Admin'
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-16 bg-[#0F172A] border-b border-slate-800 px-4 flex items-center justify-between shadow-sm">
        {/* Left Brand & Plant Identifier */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2.5 bg-slate-800/90 border border-slate-700 px-3 py-1.5 rounded-lg">
            <Cpu className="w-5 h-5 text-sky-400" />
            <div>
              <h1 className="text-xs font-bold tracking-wide text-slate-100 uppercase">SMART PLC & SCADA PLATFORM</h1>
              <p className="text-[10px] text-slate-400 font-mono">500MW Thermal Power Plant Project</p>
            </div>
          </div>

          {/* Global Connection Badge */}
          <div className="hidden md:flex items-center space-x-2 bg-emerald-950/60 border border-emerald-500/30 px-2.5 py-1 rounded-md text-xs text-emerald-400 font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>PLC DRIVER CONNECTED (0.5s Scan)</span>
          </div>
        </div>

        {/* Center Search / Search Bar */}
        <div className="hidden lg:flex items-center relative w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3" />
          <input 
            type="text" 
            placeholder="Search tags, assets (TRB-01, DB10, 40001)..."
            className="w-full bg-slate-900 text-xs text-slate-200 pl-8 pr-3 py-1.5 rounded-lg border border-slate-700/80 focus:outline-none focus:border-sky-500"
          />
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-3">
          {/* Fresher Project & Viva Prep Button */}
          <button
            onClick={() => setShowFresherGuide(true)}
            className="px-3 py-1.5 bg-sky-600/20 hover:bg-sky-600/30 text-sky-400 border border-sky-500/40 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition"
            title="Open Project Viva & Learning Guide"
          >
            <GraduationCap className="w-4 h-4" />
            <span className="hidden sm:inline">Fresher Viva Guide</span>
          </button>

          {/* Time Display */}
          <div className="hidden sm:flex flex-col text-right font-mono text-xs text-slate-400">
            <span className="text-slate-200 font-semibold">{timeStr}</span>
            <span className="text-[10px] text-slate-400">Shift A | Unit 1</span>
          </div>

          {/* Active Alarms Notification Badge */}
          <div className="relative cursor-pointer hover:opacity-80 transition">
            <div className="p-2 bg-slate-800 rounded-lg border border-slate-700">
              <Bell className="w-4 h-4 text-slate-300" />
              {activeAlarmsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {activeAlarmsCount}
                </span>
              )}
            </div>
          </div>

          {/* Role Switcher */}
          <div className="relative">
            <button 
              onClick={() => setShowRoleDropdown(!showRoleDropdown)}
              className="flex items-center space-x-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 px-3 py-1.5 rounded-lg transition"
            >
              <div className="w-5 h-5 rounded-full bg-sky-600/30 border border-sky-400 flex items-center justify-center text-sky-300 text-xs font-bold">
                {currentRole.charAt(0)}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-xs font-semibold text-slate-200">S. Varsha</p>
                <p className="text-[10px] text-sky-400 font-mono leading-tight">{currentRole}</p>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {showRoleDropdown && (
              <div className="absolute right-0 mt-2 w-52 bg-slate-900 border border-slate-700 rounded-xl shadow-xl z-50 py-1 divide-y divide-slate-800">
                <div className="px-3 py-2">
                  <p className="text-xs font-bold text-slate-300">Switch User Role</p>
                  <p className="text-[10px] text-slate-400">RBAC Security Demo</p>
                </div>
                <div className="py-1">
                  {roles.map(r => (
                    <button
                      key={r}
                      onClick={() => {
                        onRoleChange(r);
                        setShowRoleDropdown(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs flex items-center justify-between hover:bg-slate-800 transition ${currentRole === r ? 'text-sky-400 font-bold bg-slate-800/80' : 'text-slate-300'}`}
                    >
                      <span>{r}</span>
                      {currentRole === r && <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Fresher Learning & Viva Guide Modal */}
      <FresherGuideModal 
        isOpen={showFresherGuide}
        onClose={() => setShowFresherGuide(false)}
      />
    </>
  );
};
