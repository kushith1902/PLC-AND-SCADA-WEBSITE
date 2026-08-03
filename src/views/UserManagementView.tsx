import React from 'react';
import { Users, Shield, Lock, Eye, CheckCircle2 } from 'lucide-react';
import { UserRole } from '../types/scada';

interface UserManagementViewProps {
  currentRole: UserRole;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ currentRole }) => {
  const users = [
    { name: 'S. Varsha', email: 'varsha@plant.corp', role: 'Operator', dept: 'Control Room Operations', status: 'Active' },
    { name: 'R. Sharma', email: 'r.sharma@plant.corp', role: 'Shift Engineer', dept: 'Thermal Operations', status: 'Active' },
    { name: 'A. Patel', email: 'a.patel@plant.corp', role: 'Maintenance Engineer', dept: 'Mechanical Maint.', status: 'Active' },
    { name: 'M. Khan', email: 'm.khan@plant.corp', role: 'Electrical Engineer', dept: 'Substation & Grid', status: 'Active' },
    { name: 'K. Tanaka', email: 'k.tanaka@plant.corp', role: 'Instrumentation Engineer', dept: 'DCS & PLC Automation', status: 'Active' },
    { name: 'J. Henderson', email: 'j.henderson@plant.corp', role: 'Plant Manager', dept: 'Executive Ops', status: 'Active' },
  ];

  const auditLogs = [
    { time: '21:40:12', user: 'S. Varsha', role: 'Operator', action: 'ACK_ALARM', details: 'Acknowledged Critical Alarm TRB-01 Vibration' },
    { time: '21:15:00', user: 'R. Sharma', role: 'Shift Engineer', action: 'SETPOINT_CHANGE', details: 'Updated Coal Feeder Setpoint to 185.0 T/H' },
    { time: '20:50:22', user: 'K. Tanaka', role: 'Instrumentation Engineer', action: 'PLC_RESCAN', details: 'Polled OPC UA Node ns=2;s=ThermalPlant' },
  ];

  return (
    <div className="space-y-6 pb-12">
      <div className="glass-panel p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-slate-100 flex items-center space-x-2">
            <Users className="w-5 h-5 text-blue-400" />
            <span>ROLE-BASED ACCESS CONTROL (RBAC) & AUDIT LOGS</span>
          </h2>
          <p className="text-xs text-slate-400">
            User Permissions Matrix | Immutable Security Audit Trail | Active Sessions
          </p>
        </div>
      </div>

      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100">Authorized Personnel Directory</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <th className="p-3">User Name</th>
                <th className="p-3">Email Address</th>
                <th className="p-3">Role</th>
                <th className="p-3">Department</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {users.map((u, i) => (
                <tr key={i} className="hover:bg-slate-900/40">
                  <td className="p-3 text-slate-100 font-bold">{u.name}</td>
                  <td className="p-3 text-slate-400">{u.email}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      {u.role}
                    </span>
                  </td>
                  <td className="p-3 text-slate-300">{u.dept}</td>
                  <td className="p-3 text-emerald-400 font-bold">{u.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Security Audit Trail */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
        <h3 className="text-sm font-bold text-slate-100">Immutable Security Audit Log</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="bg-slate-900/90 text-slate-400 border-b border-slate-800">
                <th className="p-3">Time</th>
                <th className="p-3">User</th>
                <th className="p-3">Role</th>
                <th className="p-3">Action</th>
                <th className="p-3">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {auditLogs.map((log, idx) => (
                <tr key={idx} className="hover:bg-slate-900/40">
                  <td className="p-3 text-slate-400">{log.time}</td>
                  <td className="p-3 text-slate-200 font-bold">{log.user}</td>
                  <td className="p-3 text-blue-400">{log.role}</td>
                  <td className="p-3 text-amber-400 font-bold">{log.action}</td>
                  <td className="p-3 text-slate-300">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
