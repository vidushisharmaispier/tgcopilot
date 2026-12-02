import { ChartColumn, Check, Cloud, Layers, Link2, Puzzle, Repeat } from 'lucide-react';
import { cn } from '@/lib/utils';

const rows = [
  { u: 'marketbrief', c: '#1673C4' },
  { u: 'startupdesk', c: '#19B98D' },
  { u: 'aitoolsdaily', c: '#6E56F7' },
  { u: 'fintechindia', c: '#0E7490' },
  { u: 'growthhacks', c: '#F59E0B' },
];

/** The extension side panel: bulk add, auto-fetched links, similar-channel expansion, cloud sync, views. Sample data. */
export function ExtensionPanel({ className, compact = false, autoplay = true, rows: rowCount }: { className?: string; compact?: boolean; autoplay?: boolean; rows?: number }) {
  return (
    <div className={cn(autoplay && 'in-view', 'flex w-[300px] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-[0_40px_80px_-30px_rgb(15_35_71/0.5)]', className)} aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <span className="flex items-center gap-2 text-[13px] font-bold text-ink"><span className="flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-tg to-brand text-white"><Puzzle className="h-3.5 w-3.5" /></span>TG Copilot</span>
        <span className="flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[10px] font-bold text-success"><Cloud className="h-3 w-3" />Saved</span>
      </div>
      <div className="flex gap-1 border-b border-line px-3 pt-2 text-[11px] font-semibold">
        <span className="border-b-2 border-brand px-2 pb-2 text-brand">Channels</span>
        <span className="px-2 pb-2 text-muted">Similar</span>
        <span className="px-2 pb-2 text-muted">Views</span>
      </div>
      <div className="flex flex-col gap-3 p-3.5">
        <div className="rounded-xl border border-dashed border-line-2 bg-mist p-2.5">
          <p className="flex items-center gap-1.5 text-[10.5px] font-semibold text-muted"><Layers className="h-3 w-3 text-brand" />Bulk add</p>
          <p className="mt-1 font-mono text-[10px] leading-relaxed text-ink-2">@marketbrief @startupdesk<br />@aitoolsdaily @fintechindia …</p>
          <span className="mt-2 flex h-7 items-center justify-center rounded-lg bg-brand text-[11px] font-bold text-white">Add 48 channels</span>
        </div>
        <div className="rounded-xl bg-violet-soft p-2.5">
          <div className="flex items-center justify-between text-[10.5px] font-semibold"><span className="flex items-center gap-1.5 text-violet"><Repeat className="h-3 w-3" />Adding similar channels</span><span className="text-violet">Round 3</span></div>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-white"><div className="ext-progress h-1.5 rounded-full bg-gradient-to-r from-violet to-tg" /></div>
        </div>
        <ul className="slide-stagger flex flex-col gap-1.5">
          {rows.slice(0, rowCount ?? (compact ? 3 : 5)).map((r) => (
            <li key={r.u} className="flex items-center gap-2 rounded-lg border border-line px-2 py-1.5">
              <span className="h-6 w-6 flex-none rounded-full" style={{ background: r.c }} />
              <span className="min-w-0 flex-1 leading-tight">
                <span className="block truncate text-[11px] font-semibold text-ink">@{r.u}</span>
                <span className="flex items-center gap-1 truncate text-[9.5px] text-muted"><Link2 className="h-2.5 w-2.5 text-brand" />t.me/{r.u}</span>
              </span>
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success-soft text-success"><Check className="h-2.5 w-2.5" strokeWidth={3.5} /></span>
            </li>
          ))}
        </ul>
        {!compact && (
          <div className="rounded-xl border border-line p-2.5">
            <p className="flex items-center justify-between text-[10.5px] font-semibold text-muted"><span className="flex items-center gap-1.5"><ChartColumn className="h-3 w-3 text-brand" />Views report</span><span className="text-ink">7 days</span></p>
            <div className="grow-bars grow-now mt-2 flex h-10 items-end gap-1">
              {[40, 55, 48, 66, 60, 78, 72, 90].map((h, i) => <span key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-brand to-tg" style={{ height: `${h}%`, animationDelay: `${0.6 + i * 0.06}s` }} />)}
            </div>
          </div>
        )}
        <p className="text-center text-[9.5px] font-semibold text-warning">Sample data</p>
      </div>
    </div>
  );
}

/** Browser window with a channel-targeting page and the extension panel docked on the right. */
export function ExtensionUI({ className, autoplay = true, rows }: { className?: string; autoplay?: boolean; rows?: number }) {
  const chips = ['@marketbrief', '@startupdesk', '@aitoolsdaily', '@fintechindia', '@growthhacks', '@devtoolsweekly', '@worldwire', '+41'];
  return (
    <div className={cn(autoplay && 'in-view', 'relative overflow-hidden rounded-2xl border border-line bg-white shadow-[0_50px_100px_-40px_rgb(15_35_71/0.45)]', className)} aria-hidden="true">
      <div className="flex h-10 items-center gap-2 border-b border-line bg-mist px-4">
        <span className="h-2.5 w-2.5 rounded-full bg-[#f2b8b5]" /><span className="h-2.5 w-2.5 rounded-full bg-[#f5d9a8]" /><span className="h-2.5 w-2.5 rounded-full bg-[#b9e3c8]" />
        <span className="ml-3 flex h-6 flex-1 items-center rounded-md border border-line bg-white px-3 text-[11px] text-muted">Telegram ad: target channels</span>
        <span className="ml-1 flex h-6 w-6 items-center justify-center rounded-md bg-tg text-white"><Puzzle className="h-3.5 w-3.5" /></span>
      </div>
      <div className="flex">
        <div className="hidden min-w-0 flex-1 flex-col gap-3 p-5 sm:flex [background-image:radial-gradient(rgb(22_115_196/0.06)_1px,transparent_1px)] [background-size:16px_16px]">
          <span className="h-3 w-40 rounded-full bg-[#cfdceb]" />
          <span className="h-2.5 w-24 rounded-full bg-[#e2eaf3]" />
          <div className="mt-2 rounded-xl border border-line bg-white p-3">
            <p className="text-[11px] font-semibold text-muted">Target channels</p>
            <div className="slide-stagger mt-2 flex flex-wrap gap-1.5">
              {chips.map((c, i) => (
                <span key={c} className={cn('rounded-full px-2 py-1 text-[10.5px] font-semibold', i === chips.length - 1 ? 'bg-brand text-white' : 'bg-tg-soft text-brand')}>{c}</span>
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-line bg-white p-3">
            <span className="block h-2 w-3/4 rounded-full bg-[#e2eaf3]" />
            <span className="mt-2 block h-2 w-1/2 rounded-full bg-[#e2eaf3]" />
            <span className="mt-2 block h-2 w-2/3 rounded-full bg-[#e2eaf3]" />
          </div>
          <div className="h-16 rounded-xl border border-line bg-white" />
        </div>
        <div className="border-l border-line bg-mist/60 p-3 sm:p-4">
          <ExtensionPanel className="w-[268px] shadow-none" autoplay={false} rows={rows} />
        </div>
      </div>
    </div>
  );
}
