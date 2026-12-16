'use client';
import { useOS } from '@/lib/store';
import { OSWindow } from '@/lib/types';
import { Minus, Square, X, Maximize2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { renderModule } from '@/modules/registry';

export function Window({ win }: { win: OSWindow }) {
  const { focusWindow, closeWindow, minimizeWindow, maximizeWindow, moveWindow, resizeWindow, modules } = useOS();
  const mod = modules.find((m) => m.code === win.moduleCode);
  const dragRef = useRef<{ dx: number; dy: number } | null>(null);
  const resizeRef = useRef<{ sx: number; sy: number; w: number; h: number } | null>(null);
  const [hover, setHover] = useState(false);

  const onMouseDown = (e: React.MouseEvent) => {
    focusWindow(win.id);
    if (win.maximized) return;
    dragRef.current = { dx: e.clientX - win.x, dy: e.clientY - win.y };
    const onMove = (ev: MouseEvent) => {
      if (!dragRef.current) return;
      moveWindow(win.id, Math.max(0, ev.clientX - dragRef.current.dx), Math.max(0, ev.clientY - dragRef.current.dy));
    };
    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  const onResizeDown = (e: React.MouseEvent) => {
    e.stopPropagation();
    focusWindow(win.id);
    resizeRef.current = { sx: e.clientX, sy: e.clientY, w: win.w, h: win.h };
    const onMove = (ev: MouseEvent) => {
      if (!resizeRef.current) return;
      resizeWindow(
        win.id,
        Math.max(400, resizeRef.current.w + ev.clientX - resizeRef.current.sx),
        Math.max(300, resizeRef.current.h + ev.clientY - resizeRef.current.sy)
      );
    };
    const onUp = () => {
      resizeRef.current = null;
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
  };

  if (win.minimized) return null;

  return (
    <div
      className={`fixed window-in ${win.maximized ? 'inset-0 z-[500]' : ''}`}
      style={
        win.maximized
          ? { zIndex: win.z }
          : {
              left: win.x,
              top: win.y,
              width: win.w,
              height: win.h,
              zIndex: win.z,
            }
      }
      onMouseDown={() => focusWindow(win.id)}
    >
      <div
        className="glass window-shadow rounded-xl flex flex-col h-full overflow-hidden"
        style={{ borderTop: `2px solid ${mod?.color || '#6366f1'}` }}
      >
        {/* Title bar */}
        <div
          onMouseDown={onMouseDown}
          onDoubleClick={() => maximizeWindow(win.id)}
          className="flex items-center justify-between px-3 py-2 cursor-grab active:cursor-grabbing border-b border-white/5 select-none"
        >
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded" style={{ background: mod?.color }} />
            <span className="text-sm font-medium text-white/90">{win.title}</span>
            <span className="text-[10px] text-white/40 ml-1">{win.moduleCode}</span>
          </div>
          <div className="flex items-center gap-1" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
            <button
              onClick={(e) => { e.stopPropagation(); minimizeWindow(win.id); }}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10"
            >
              <Minus size={14} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); maximizeWindow(win.id); }}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-white/10"
            >
              {win.maximized ? <Square size={12} /> : <Maximize2 size={12} />}
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); closeWindow(win.id); }}
              className="w-7 h-7 flex items-center justify-center rounded hover:bg-red-500/80"
            >
              <X size={14} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto bg-black/30">{renderModule(win.moduleCode)}</div>

        {/* Resize handle */}
        {!win.maximized && (
          <div
            onMouseDown={onResizeDown}
            className="absolute bottom-0 right-0 w-4 h-4 cursor-nwse-resize"
            style={{ background: 'linear-gradient(135deg, transparent 50%, rgba(255,255,255,0.2) 50%)' }}
          />
        )}
      </div>
    </div>
  );
}
