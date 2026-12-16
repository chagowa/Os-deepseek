'use client';
import { Sparkles, Package } from 'lucide-react';
import { ModuleCode } from '@/lib/types';

export function PlaceholderModule({ code }: { code: ModuleCode }) {
  return (
    <div className="h-full flex flex-col items-center justify-center p-8 text-center">
      <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-4">
        <Package size={28} />
      </div>
      <h2 className="text-lg font-semibold">{code}</h2>
      <p className="text-sm text-white/50 mt-2 max-w-sm">
        This module is part of the roadmap. The UI shell is being wired up — full capabilities coming in a future phase.
      </p>
      <button className="mt-6 flex items-center gap-2 px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-sm">
        <Sparkles size={14} /> Notify me when ready
      </button>
    </div>
  );
}
