import { esc } from '../ui.js';

// UI info page — current theme + accent dikhata hai (change Settings me hota hai).
export function panelUi(sess, theme, accent) {
  const th = esc(theme || 'blue');
  const ac = accent ? esc(accent.acc) : 'Default';
  return '<div class="pagehead"><div class="ph-ic"><i class="bi bi-gear-2"></i></div>'
    + '<div class="flex-1 min-w-0"><h1 class="truncate">UI</h1><p class="truncate">Interface options for this panel</p></div></div>'
    + '<div class="grid grid-cols-1 md:grid-cols-2 gap-4">'
    + '<div class="glass-card p-5"><h3 class="font-black mb-1"><i class="bi bi-palette-fill mr-1"></i>UI Theme</h3>'
    + '<p class="text-[11px] text-slate-500 mb-2">Current: ' + th + '</p>'
    + '<p class="text-[11px] text-slate-500">Change karo Settings &gt; UI Theme.</p></div>'
    + '<div class="glass-card p-5"><h3 class="font-black mb-1"><i class="bi bi-dashed-circle mr-1"></i>Accent</h3>'
    + '<p class="text-[11px] text-slate-500 mb-2">' + ac + '</p>'
    + '<p class="text-[11px] text-slate-500">Custom accent sirf is panel pe apply hota hai.</p></div>'
    + '<div class="glass-card p-5"><h3 class="font-black mb-1"><i class="bi bi-layout-panel mr-1"></i>Layout</h3>'
    + '<p class="text-[11px] text-slate-500 mb-2">Sidebar + glass cards. Login bhi isi layout me chal raha hai.</p></div>'
    + '</div>'
    + '<div class="mt-4"><a href="/settings" class="btn-premium px-4 py-2.5 rounded-xl text-xs font-bold"><i class="bi bi-gear"></i> Open Settings</a></div>';
}
