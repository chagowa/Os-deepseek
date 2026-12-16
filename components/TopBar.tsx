'use client';
import { useOS } from '@/lib/store';
import { Bell, Search, Wifi, WifiOff, ChevronDown, User, Building2, LogOut, Settings } from 'lucide-react';
import { useState } from 'react';

export function TopBar() {
  const { activeOrg, orgs, setActiveOrg, setNotifOpen, setCommandOpen, online, toggleOnline, notifications } = useOS();
  const [orgMenu, setOrgMenu] = useState(false);
  const [userMenu, setUserMenu] = useState(false);
  const unread = notifications.filter((n) => !n.read).length;

  return (
    <div className="glass fixed top-0 left-0 right-0 h-11 z-[900] flex items-center justify-between px-3 border-b border-white/10">
      {/* Left: Org switcher */}
      <div className="flex items-center gap-2 relative">
        <button
          onClick={() => setOrgMenu(!orgMenu)}
          className="flex items-center gap-2 px-2 py-1 rounded-md hover:bg-white/10 text-sm"
        >
          <div className="w-6 h-6 rounded bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <Building2 size={14} />
          </div>
          <span className="font-medium text-white/90 hidden sm:inline">{activeOrg.name}</span>
          <ChevronDown size={14} className="text-white/50" />
        </button>

        {orgMenu && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOrgMenu(false)} />
            <div className="absolute top-full left-0 mt-1 w-72 glass rounded-lg shadow-2xl z-50 p-2">
              <div className="text-[10px] uppercase tracking-wider text-white/40 px-2 py-1">Organisations</div>
              {orgs.map((o) => (
                <button
                  key={o.id}
                  onClick={() => { setActiveOrg(o); setOrgMenu(false); }}
                  className={`w-full flex items-center justify-between px-2 py-2 rounded hover:bg-white/10 text-sm ${o.id === activeOrg.id ? 'bg-white/10' : ''}`}
                >
                  <div className="text-left">
                    <div className="text-white/90">{o.name}</div>
                    <div className="text-[10px] text-white/40">{o.plan} · {o.role}</div>
                  </div>
                  {o.id === activeOrg.id && <div className="w-2 h-2 rounded-full bg-emerald-400" />}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Center: Search */}
      <button
        onClick={() => setCommandOpen(true)}
        className="hidden md:flex items-center gap-2 px-4 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm text-white/60 w-80"
      >
        <Search size={14} />
        <span>Search or run command…</span>
        <kbd className="ml-auto text-[10px] bg-white/10 px-1.5 py-0.5 rounded">⌘K</kbd>
      </button>

      {/* Right: status + notif + user */}
      <div className="flex items-center gap-2">
        <button onClick={toggleOnline} title={online ? 'Online' : 'Offline'} className="p-2 rounded hover:bg-white/10">
          {online ? <Wifi size={16} className="text-emerald-400" /> : <WifiOff size={16} className="text-red-400" />}
        </button>

        <button onClick={() => setNotifOpen(true)} className="relative p-2 rounded hover:bg-white/10">
          <Bell size={16} />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-red-500 text-[9px] flex items-center justify-center font-bold">
              {unread}
            </span>
          )}
        </button>

        <div className="relative">
          <button onClick={() => setUserMenu(!userMenu)} className="flex items-center gap-2 p-1 rounded hover:bg-white/10">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center text-xs font-bold">
              TM
            </div>
          </button>
          {userMenu && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setUserMenu(false)} />
              <div className="absolute top-full right-0 mt-1 w-56 glass rounded-lg shadow-2xl z-50 p-1">
                <div className="px-3 py-2 border-b border-white/10">
                  <div className="text-sm font-medium">Tadala Mwale</div>
                  <div className="text-[11px] text-white/50">tadala@blantyre.co.mw</div>
                </div>
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-white/10 text-sm">
                  <User size={14} /> Profile
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-white/10 text-sm">
                  <Settings size={14} /> Settings
                </button>
                <button className="w-full flex items-center gap-2 px-3 py-2 rounded hover:bg-red-500/20 text-sm text-red-400">
                  <LogOut size={14} /> Sign out
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
