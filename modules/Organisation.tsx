'use client';
import { Building2, MapPin, Globe, Clock, Coins, Users } from 'lucide-react';

export function OrganisationModule() {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Organisation Profile</h1>
        <p className="text-sm text-white/50 mt-1">Legal details, branches and configuration</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-lg bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
              <Building2 size={22} />
            </div>
            <div>
              <h2 className="font-semibold">Blantyre Trading Co.</h2>
              <p className="text-xs text-white/40">Since 2018 · Business Plan</p>
            </div>
          </div>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-white/50">Legal name</dt>
              <dd>Blantyre Trading Company Limited</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/50">Registration</dt>
              <dd className="font-mono text-xs">MW-REG-884213</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/50">Country</dt>
              <dd>Malawi 🇲🇼</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/50">Currency</dt>
              <dd>MWK (Malawian Kwacha)</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-white/50">Timezone</dt>
              <dd>Africa/Blantyre (UTC+2)</dd>
            </div>
          </dl>
        </div>

        <div className="glass rounded-xl p-5">
          <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
            <MapPin size={14} /> Branches (3)
          </h3>
          <div className="space-y-2">
            {[
              { name: 'Blantyre HQ', code: 'BLT', addr: 'Victoria Ave, Blantyre' },
              { name: 'Lilongwe Office', code: 'LLW', addr: 'City Centre, Lilongwe' },
              { name: 'Mzuzu Warehouse', code: 'MZU', addr: 'Industrial Area, Mzuzu' },
            ].map((b) => (
              <div key={b.code} className="flex items-center justify-between p-3 rounded-lg bg-white/5">
                <div>
                  <div className="text-sm font-medium">{b.name}</div>
                  <div className="text-xs text-white/40">{b.addr}</div>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10">{b.code}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
