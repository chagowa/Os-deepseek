'use client';
import { useOS } from '@/lib/store';
import { Search, LayoutDashboard, Plus, Wifi, WifiOff, Sparkles, Command } from 'lucide-react';
import { useEffect, useState } from 'react';

export function CommandPalette() {
  const { commandOpen, setCommandOpen, modules, openWindow, setLauncher, toggleOnline, online } = useOS();
  const [q, setQ] = useState('');

  useEffect(() => {
    if (!commandOpen) setQ('');
  }, [commandOpen]);

  if (!commandOpen) return null;

  const actions = [
    ...modules.filter((m) => m.installed).map((m) => ({
      label: `Open ${m.name}`,
      icon: LayoutDashboard,
      run: () => openWindow(m.code, m.name),
    })),
    { label: 'Open App Marketplace', icon: Plus, run: () => setLauncher(true) },
    { label: online ? 'Go offline' : 'Go online', icon: online ? WifiOff : Wifi, run: toggleOnline },
    { label: 'Ask AI Assistant', icon: Sparkles, run: () => openWindow('AI-CORE' as any, 'AI Assistant') },
  ].filter((a) => a.label.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="fixed inset-0 z-[960] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-24" onClick={() => setCommandOpen(false)}>
      <div className="glass rounded-xl w-full max-w-xl shadow-2xl overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
          <Search size={16} className="text-white/40" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Type a command or search modules…"
            className="flex-1 bg-transparent outline-none text-sm"
          />
          <kbd className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-auto p-1">
          {actions.map((a, i) => (
            <button
              key={i}
              onClick={() => { a.run(); setCommandOpen(false); }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-md hover:bg-white/10 text-sm text-left"
            >
              <a.icon size={14} className="text-white/50" />
              <span>{a.label}</span>
            </button>
          ))}
          {!actions.length && <div className="p-6 text-center text-sm text-white/40">No results</div>}
        </div>
      </div>
    </div>
  );
}
