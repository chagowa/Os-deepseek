'use client';
import { useOS } from '@/lib/store';
import * as Icons from 'lucide-react';
import { useEffect } from 'react';

export function Dock() {
  const { modules, openWindow, windows, focusWindow, minimized, } = useOS();
  const installed = modules.filter((m) => m.installed);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        useOS.getState().setCommandOpen(true);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  return (
    <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-[800]">
      <div className="glass rounded-2xl px-2 py-1.5 flex items-center gap-1 shadow-2xl">
        {installed.map((m) => {
          const Icon = (Icons as any)[m.icon] || Icons.Square;
          const isOpen = windows.some((w) => w.moduleCode === m.code);
          return (
            <button
              key={m.code}
              onClick={() => {
                const win = windows.find((w) => w.moduleCode === m.code);
                if (win) focusWindow(win.id);
                else openWindow(m.code, m.name);
              }}
              title={m.name}
              className="relative group p-2.5 rounded-xl hover:bg-white/10 transition-colors"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: m.color + '22', color: m.color }}
              >
                <Icon size={18} />
              </div>
              {isOpen && (
                <div className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-white/80" />
              )}
              <div className="absolute -top-9 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs px-2 py-1 rounded bg-black/90 border border-white/10 opacity-0 group-hover:opacity-100 pointer-events-none transition">
                {m.name}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
