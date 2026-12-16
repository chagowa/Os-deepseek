import { create } from 'zustand';
import { AppNotification, Org, OSModule, OSWindow } from './types';
import { MOCK_MODULES, MOCK_NOTIFICATIONS, MOCK_ORGS } from './mock-data';

interface OSState {
  orgs: Org[];
  activeOrg: Org;
  modules: OSModule[];
  windows: OSWindow[];
  notifications: AppNotification[];
  launcherOpen: boolean;
  notifOpen: boolean;
  commandOpen: boolean;
  online: boolean;

  setActiveOrg: (o: Org) => void;
  setLauncher: (v: boolean) => void;
  setNotifOpen: (v: boolean) => void;
  setCommandOpen: (v: boolean) => void;
  toggleOnline: () => void;
  installModule: (code: string) => void;
  uninstallModule: (code: string) => void;
  openWindow: (code: string, title: string) => void;
  closeWindow: (id: string) => void;
  minimizeWindow: (id: string) => void;
  maximizeWindow: (id: string) => void;
  focusWindow: (id: string) => void;
  moveWindow: (id: string, x: number, y: number) => void;
  resizeWindow: (id: string, w: number, h: number) => void;
  markAllRead: () => void;
}

let zTop = 10;

export const useOS = create<OSState>((set, get) => ({
  orgs: MOCK_ORGS,
  activeOrg: MOCK_ORGS[0],
  modules: MOCK_MODULES,
  windows: [],
  notifications: MOCK_NOTIFICATIONS,
  launcherOpen: false,
  notifOpen: false,
  commandOpen: false,
  online: true,

  setActiveOrg: (o) => set({ activeOrg: o }),
  setLauncher: (v) => set({ launcherOpen: v }),
  setNotifOpen: (v) => set({ notifOpen: v }),
  setCommandOpen: (v) => set({ commandOpen: v }),
  toggleOnline: () => set((s) => ({ online: !s.online })),

  installModule: (code) =>
    set((s) => ({
      modules: s.modules.map((m) => (m.code === code ? { ...m, installed: true } : m)),
    })),

  uninstallModule: (code) =>
    set((s) => ({
      modules: s.modules.map((m) => (m.code === code ? { ...m, installed: false } : m)),
    })),

  openWindow: (code, title) => {
    const existing = get().windows.find((w) => w.moduleCode === code);
    if (existing) {
      set((s) => ({
        windows: s.windows.map((w) =>
          w.id === existing.id ? { ...w, minimized: false, z: ++zTop } : w
        ),
      }));
      return;
    }
    const count = get().windows.length;
    const id = `w-${code}-${Date.now()}`;
    set((s) => ({
      windows: [
        ...s.windows,
        {
          id,
          moduleCode: code,
          title,
          x: 80 + (count % 5) * 40,
          y: 80 + (count % 5) * 40,
          w: 900,
          h: 600,
          minimized: false,
          maximized: false,
          z: ++zTop,
        },
      ],
      launcherOpen: false,
    }));
  },

  closeWindow: (id) => set((s) => ({ windows: s.windows.filter((w) => w.id !== id) })),

  minimizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, minimized: true } : w)),
    })),

  maximizeWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, maximized: !w.maximized, z: ++zTop } : w)),
    })),

  focusWindow: (id) =>
    set((s) => ({
      windows: s.windows.map((w) => (w.id === id ? { ...w, z: ++zTop, minimized: false } : w)),
    })),

  moveWindow: (id, x, y) =>
    set((s) => ({ windows: s.windows.map((w) => (w.id === id ? { ...w, x, y } : w)) })),

  resizeWindow: (id, w, h) =>
    set((s) => ({ windows: s.windows.map((win) => (win.id === id ? { ...win, w, h } : win)) })),

  markAllRead: () =>
    set((s) => ({ notifications: s.notifications.map((n) => ({ ...n, read: true })) })),
}));
