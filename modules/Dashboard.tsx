'use client';
import { TrendingUp, Users, DollarSign, Package, ArrowUpRight, Activity } from 'lucide-react';

const stats = [
  { label: 'Revenue (MTD)', value: 'MWK 12.4M', change: '+18.2%', icon: DollarSign, color: '#10b981' },
  { label: 'Active Customers', value: '248', change: '+12', icon: Users, color: '#6366f1' },
  { label: 'Open Orders', value: '34', change: '-4', icon: Package, color: '#f59e0b' },
  { label: 'Growth YoY', value: '42.6%', change: '+6.1%', icon: TrendingUp, color: '#ec4899' },
];

const activity = [
  { time: '10:24', text: 'New sales order #SO-1024 created by Grace P.' },
  { time: '09:58', text: 'Stock received: 200× Maize Flour (Blantyre WH)' },
  { time: '09:31', text: 'Invoice INV-2281 paid by Nyasa Distributors' },
  { time: '08:47', text: 'New user invited: john@blantyretrading.co.mw' },
  { time: '08:12', text: 'Journal entry JE-441 posted to ledger' },
];

const bars = [40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 88];

export function DashboardModule() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Business Overview</h1>
        <p className="text-sm text-white/50 mt-1">Real-time snapshot · Blantyre Trading Co.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="glass rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: s.color + '22', color: s.color }}>
                <s.icon size={18} />
              </div>
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                {s.change} <ArrowUpRight size={12} />
              </span>
            </div>
            <div className="mt-3">
              <div className="text-xs text-white/50">{s.label}</div>
              <div className="text-xl font-semibold mt-0.5">{s.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="glass rounded-xl p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold">Monthly Revenue Trend</h3>
            <Activity size={14} className="text-white/40" />
          </div>
          <div className="flex items-end gap-2 h-40">
            {bars.map((b, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full rounded-t bg-gradient-to-t from-indigo-600 to-indigo-400" style={{ height: `${b}%` }} />
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-white/40">
            {['J','F','M','A','M','J','J','A','S','O','N','D'].map((m) => <span key={m}>{m}</span>)}
          </div>
        </div>

        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {activity.map((a, i) => (
              <div key={i} className="flex gap-3 text-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0" />
                <div>
                  <div className="text-white/80">{a.text}</div>
                  <div className="text-white/30 mt-0.5">{a.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
