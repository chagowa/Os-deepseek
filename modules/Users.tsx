'use client';
import { UserPlus, Mail, Shield } from 'lucide-react';

const users = [
  { name: 'Tadala Mwale', email: 'tadala@blantyre.co.mw', role: 'Owner', status: 'active', initials: 'TM', color: '#10b981' },
  { name: 'Grace Phiri', email: 'grace@blantyre.co.mw', role: 'Admin', status: 'active', initials: 'GP', color: '#6366f1' },
  { name: 'John Banda', email: 'john@blantyre.co.mw', role: 'Accountant', status: 'active', initials: 'JB', color: '#f59e0b' },
  { name: 'Mary Tembo', email: 'mary@blantyre.co.mw', role: 'Sales', status: 'invited', initials: 'MT', color: '#ec4899' },
  { name: 'Peter Mvula', email: 'peter@blantyre.co.mw', role: 'Inventory', status: 'active', initials: 'PM', color: '#0ea5e9' },
];

export function UsersModule() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Team Members</h1>
          <p className="text-sm text-white/50 mt-1">5 users · 1 pending invitation</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-sm">
          <UserPlus size={14} /> Invite User
        </button>
      </div>

      <div className="glass rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-white/5">
            <tr className="text-left text-white/50 text-xs">
              <th className="px-4 py-3">User</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.email} className="border-t border-white/5 hover:bg-white/[0.03]">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: u.color + '33', color: u.color }}>
                      {u.initials}
                    </div>
                    <div>
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-white/40">{u.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs px-2 py-0.5 rounded bg-white/10 flex items-center gap-1 w-fit">
                    <Shield size={10} /> {u.role}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded ${u.status === 'active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-amber-500/20 text-amber-400'}`}>
                    {u.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button className="text-xs text-white/40 hover:text-white">
                    <Mail size={14} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
