'use client';
import { Upload, FileText, Image, FileSpreadsheet, FolderOpen } from 'lucide-react';

const files = [
  { name: 'Q4-Financial-Report.pdf', size: '2.4 MB', type: 'pdf', date: 'Dec 12' },
  { name: 'Supplier-Contract-Signed.pdf', size: '890 KB', type: 'pdf', date: 'Dec 10' },
  { name: 'Stock-Count-Nov.xlsx', size: '145 KB', type: 'sheet', date: 'Dec 8' },
  { name: 'Store-Front-Photo.jpg', size: '3.1 MB', type: 'image', date: 'Dec 5' },
  { name: 'Board-Minutes-2024Q3.docx', size: '420 KB', type: 'doc', date: 'Dec 3' },
];

const iconFor = (t: string) => t === 'image' ? Image : t === 'sheet' ? FileSpreadsheet : FileText;
const colorFor = (t: string) => t === 'image' ? '#ec4899' : t === 'sheet' ? '#10b981' : '#6366f1';

export function DocumentsModule() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Documents</h1>
          <p className="text-sm text-white/50 mt-1">5 files · 7.1 MB / 2 GB used</p>
        </div>
        <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-sm">
          <Upload size={14} /> Upload
        </button>
      </div>

      <div className="glass rounded-xl p-4 flex items-center gap-3 text-sm text-white/50">
        <FolderOpen size={16} />
        <span>/ All Files</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {files.map((f) => {
          const Icon = iconFor(f.type);
          return (
            <div key={f.name} className="glass rounded-xl p-4 hover:bg-white/5 cursor-pointer">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3" style={{ background: colorFor(f.type) + '22', color: colorFor(f.type) }}>
                <Icon size={20} />
              </div>
              <div className="text-sm font-medium truncate">{f.name}</div>
              <div className="text-xs text-white/40 mt-1">{f.size} · {f.date}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
