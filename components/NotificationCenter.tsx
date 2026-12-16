'use client';
import { useOS } from '@/lib/store';
import { X, Check, Bell, AlertTriangle, CheckCircle2, Info, XCircle } from 'lucide-react';

const icons = {
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  error: XCircle,
};
const colors = {
  info: 'text-blue-400 bg-blue-500/10',
  success: 'text-emerald-400 bg-emerald-500/10',
  warning: 'text-amber-400 bg-amber-500/10',
  error: 'text-red-400 bg-red-500/10',
};

export function NotificationCenter() {
  const { notifOpen, setNotifOpen, notifications, markAllRead } = useOS();
  if (!notifOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-[940] bg-black/40" onClick={() => setNotifOpen(false)} />
      <div className="fixed top-11 right-2 z-[950] w-96 max-h-[80vh] glass rounded-xl shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
          <h3 className="text-sm font-semibold flex items-center gap-2">
            <Bell size={14} /> Notifications
          </h3>
          <div className="flex items-center gap-1">
            <button onClick={markAllRead} className="text-xs px-2 py-1 rounded hover:bg-white/10 flex items-center gap-1">
              <Check size={12} /> Mark all read
            </button>
            <button onClick={() => setNotifOpen(false)} className="p-1 rounded hover:bg-white/10">
              <X size={14} />
            </button>
          </div>
        </div>
        <div className="overflow-auto">
          {notifications.map((n) => {
            const Icon = icons[n.type];
            return (
              <div key={n.id} className={`flex gap-3 p-3 border-b border-white/5 ${!n.read ? 'bg-white/[0.03]' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colors[n.type]}`}>
                  <Icon size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-white/90">{n.title}</div>
                  <div className="text-xs text-white/60 mt-0.5">{n.message}</div>
                  <div className="text-[10px] text-white/30 mt-1">{n.time}</div>
                </div>
                {!n.read && <div className="w-2 h-2 rounded-full bg-indigo-400 mt-2" />}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
