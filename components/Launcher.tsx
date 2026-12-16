'use client';
import { useOS } from '@/lib/store';
import * as Icons from 'lucide-react';
import { X, Download, Trash2, Search } from 'lucide-react';
import { useState } from 'react';

export function Launcher() {
  const { launcherOpen, setLauncher, modules, openWindow, installModule, uninstallModule } = useOS();
  const [query, setQuery] = useState('');

  if (!launcherOpen) return null;

  const filtered = modules.filter((m) =>
    m.name.toLowerCase().includes(query.toLowerCase()) ||
    m.description.toLowerCase().includes(query.toLowerCase())
  );
  const categories = ['Foundation', 'Operations', 'Finance', 'Intelligence'] as const;

  return (
    <div className="fixed inset-0 z-[950] bg-black/60 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setLauncher(false)}>
      <div className="glass rounded-2xl max-w-5xl w-full max-h-[85vh] flex flex-col" onClick={(e) => e.stopPropagation()}>
        {/* header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="text-lg font-semibold">Application Marketplace</h2>
            <p className="text-xs text-white/50">Install or open business modules for your organisation</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 w-64">
              <Search size={14} className="text-white/40" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search modules…"
                className="bg-transparent text-sm outline-none flex-1"
                autoFocus
              />
            </div>
            <button onClick={() => setLauncher(false)} className="p-2 rounded hover:bg-white/10">
              <X size={18} />
            </button>
          </div>
        </div>

        {/* content */}
        <div className="overflow-auto p-6">
          {categories.map((cat) => {
            const list = filtered.filter((m) => m.category === cat);
            if (!list.length) return null;
            return (
              <div key={cat} className="mb-6">
                <div className="text-[11px] uppercase tracking-wider text-white/40 mb-3">{cat}</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {list.map((m) => {
                    const Icon = (Icons as any)[m.icon] || Icons.Square;
                    return (
                      <div key={m.code} className="glass rounded-xl p-4 hover:bg-white/5 transition group">
                        <div className="flex items-start gap-3">
                          <div
                            className="w-11 h-11 rounded-lg flex items-center justify-center shrink-0"
                            style={{ background: m.color + '22', color: m.color }}
                          >
                            <Icon size={22} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="text-sm font-medium text-white/90 truncate">{m.name}</h3>
                              <span className="text-[10px] text-white/40">{m.version}</span>
                            </div>
                            <p className="text-xs text-white/50 mt-0.5 line-clamp-2">{m.description}</p>
                            <div className="text-[10px] text-white/30 mt-1 font-mono">{m.code}</div>
                          </div>
                        </div>
                        <div className="mt-3 flex items-center gap-2">
                          {m.installed ? (
                            <>
                              <button
                                onClick={() => openWindow(m.code, m.name)}
                                className="flex-1 text-xs px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20"
                              >
                                Open
                              </button>
                              <button
                                onClick={() => uninstallModule(m.code)}
                                className="p-1.5 rounded-md hover:bg-red-500/20 text-red-400"
                                title="Uninstall"
                              >
                                <Trash2 size={14} />
                              </button>
                            </>
                          ) : (
                            <button
                              onClick={() => installModule(m.code)}
                              className="flex-1 text-xs px-3 py-1.5 rounded-md bg-indigo-500/80 hover:bg-indigo-500 flex items-center justify-center gap-1.5"
                            >
                              <Download size={12} /> Install
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
