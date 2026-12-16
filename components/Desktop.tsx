'use client';
import { useOS } from '@/lib/store';
import { TopBar } from './TopBar';
import { Dock } from './Dock';
import { Launcher } from './Launcher';
import { NotificationCenter } from './NotificationCenter';
import { CommandPalette } from './CommandPalette';
import { Window } from './Window';
import { Plus, LayoutGrid } from 'lucide-react';

export function Desktop() {
  const { windows, setLauncher } = useOS();

  return (
    <div className="os-wallpaper h-screen w-screen overflow-hidden relative">
      <TopBar />

      {/* Desktop area */}
      <div className="absolute inset-0 pt-11 pb-20">
        {/* Quick actions panel (visible when no windows) */}
        {windows.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center p-8 text-center">
            <div className="glass rounded-2xl p-8 max-w-md">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mx-auto mb-4">
                <LayoutGrid size={30} />
              </div>
              <h1 className="text-2xl font-semibold">1211WRLD Business OS</h1>
              <p className="text-sm text-white/50 mt-2">Your unified operating environment. Open a module from the dock below, or launch the marketplace to install more.</p>
              <button
                onClick={() => setLauncher(true)}
                className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-sm font-medium"
              >
                <Plus size={14} /> Launch App Marketplace
              </button>
            </div>
          </div>
        )}

        {/* Windows layer */}
        {windows.map((w) => (
          <Window key={w.id} win={w} />
        ))}
      </div>

      {/* Overlays */}
      <Dock />
      <Launcher />
      <NotificationCenter />
      <CommandPalette />
    </div>
  );
}
