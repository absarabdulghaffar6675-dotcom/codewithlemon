import { Maximize2, Play, Settings, Volume2 } from 'lucide-react';

export function BrandLogo({
  size = 38,
  rounded = 'rounded-[11px]',
  alt = 'CodeWithLemon',
}: {
  size?: number;
  rounded?: string;
  alt?: string;
}) {
  return (
    <span
      style={{ width: size, height: size }}
      className={`brand-badge relative inline-flex shrink-0 items-end justify-center overflow-hidden ${rounded} ring-1 ring-white/40 select-none`}
    >
      <img
        src="/logo.png"
        alt={alt}
        draggable={false}
        className="h-[92%] w-[92%] translate-y-[4%] object-contain drop-shadow-[0_2px_4px_rgba(20,10,60,0.28)]"
      />
    </span>
  );
}

export function IndiaFlag({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[2.5px] shadow-[0_0_0_1px_rgba(255,255,255,0.35)]`}
      aria-hidden="true"
    >
      <rect width="24" height="5.34" fill="#FF9933" />
      <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
      <rect y="10.66" width="24" height="5.34" fill="#138808" />
      <circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" strokeWidth="0.65" />
      <circle cx="12" cy="8" r="0.55" fill="#000080" />
    </svg>
  );
}

export function PakistanFlag({ className = 'w-5 h-3.5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 16"
      className={`${className} shrink-0 rounded-[2.5px] shadow-[0_0_0_1px_rgba(255,255,255,0.35)]`}
      aria-hidden="true"
    >
      <rect width="24" height="16" fill="#01411C" />
      <rect width="6.2" height="16" fill="#FFFFFF" />
      <circle cx="15.3" cy="8" r="4.1" fill="#FFFFFF" />
      <circle cx="16.55" cy="7.25" r="3.45" fill="#01411C" />
      <path
        d="M17.3 5.2l.48 1.46 1.54.02-1.24.92.46 1.47-1.24-.9-1.25.9.47-1.47-1.24-.92 1.54-.02.48-1.46z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function WhatsAppIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.89 9.89 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm0 1.67c2.2 0 4.26.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.18 8.18 0 0 1-1.26-4.38c0-4.54 3.7-8.23 8.26-8.23Zm-3.16 4.42c-.19 0-.5.07-.76.35-.26.28-1 .98-1 2.38 0 1.4 1.02 2.75 1.16 2.94.14.19 2.01 3.07 4.88 4.3.68.29 1.21.47 1.62.6.68.22 1.3.19 1.79.11.55-.08 1.68-.69 1.92-1.35.24-.66.24-1.23.17-1.35-.07-.12-.26-.19-.55-.33-.29-.14-1.68-.83-1.94-.92-.26-.1-.45-.14-.64.14-.19.28-.74.92-.91 1.11-.17.19-.33.21-.62.07-.29-.14-1.2-.44-2.29-1.41-.85-.75-1.42-1.69-1.58-1.97-.17-.28-.02-.44.12-.58.13-.13.29-.33.43-.5.14-.17.19-.28.29-.47.1-.19.05-.36-.02-.5-.07-.14-.64-1.54-.88-2.11-.23-.55-.47-.48-.64-.49h-.55Z" />
    </svg>
  );
}

export function InstagramIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.85" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.5 2.5 0 0 0-1.76-1.77C18.25 5 12 5 12 5s-6.25 0-7.82.42A2.5 2.5 0 0 0 2.42 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .42 4.81 2.5 2.5 0 0 0 1.76 1.77C5.75 19 12 19 12 19s6.25 0 7.82-.42a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.42-4.81ZM10 15.02V8.98L15.2 12 10 15.02Z" />
    </svg>
  );
}

export function TikTokIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.3 6.3 0 0 0 1.86-4.48V8.74a8.24 8.24 0 0 0 4.81 1.54V6.83a4.8 4.8 0 0 1-1.04-.14Z" />
    </svg>
  );
}

/* Mockup-faithful, studio-lit 16:9 "How to Install the Product" player preview */
export function VideoShowcasePoster({
  title,
  duration,
  onPlayClick,
}: {
  title: string;
  duration: string;
  onPlayClick: () => void;
}) {
  return (
    <div
      onClick={onPlayClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPlayClick();
        }
      }}
      aria-label={`Play ${title}`}
      className="group relative flex h-full w-full cursor-pointer flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#231942] via-[#17112E] to-[#301C69] text-white select-none focus:outline-none focus-visible:ring-4 focus-visible:ring-[#6D4AFF]/55"
    >
      {/* Ambient studio lighting */}
      <div className="pointer-events-none absolute -left-14 -top-14 h-52 w-52 rounded-full bg-[#8B5CFF]/40 blur-3xl transition-opacity duration-500 group-hover:opacity-90" />
      <div className="pointer-events-none absolute -bottom-16 right-4 h-60 w-60 rounded-full bg-[#C4B5FD]/28 blur-3xl" />

      {/* Top overlay title bar (pr-14 clears the corner expand button on every screen) */}
      <div className="relative z-10 flex items-center gap-2.5 pl-3.5 pr-14 pt-3 sm:pl-5 sm:pr-16 sm:pt-4">
        <BrandLogo size={26} rounded="rounded-[8px]" alt="CodeWithLemon" />
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold tracking-tight text-white/95 sm:text-[13.5px]">
            {title}
          </p>
          <p className="hidden truncate text-[10px] font-medium text-violet-200/70 sm:block">
            Step-by-step installation tutorial • HD
          </p>
        </div>
      </div>

      {/* Layered code editor + crisp dashboard preview */}
      <div className="relative z-0 mx-auto my-auto w-[86%] max-w-[540px] py-2 sm:py-3">
        <div className="w-[79%] overflow-hidden rounded-lg border border-white/14 bg-[#120F22]/95 shadow-[0_24px_48px_rgba(6,2,24,0.55)] transition-transform duration-500 group-hover:-translate-y-0.5">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-[#FF5F57]" />
            <span className="h-2 w-2 rounded-full bg-[#FEBC2E]" />
            <span className="h-2 w-2 rounded-full bg-[#28C840]" />
            <span className="ml-2 font-mono text-[8.5px] text-white/45 sm:text-[10px]">
              pos-config.json
            </span>
          </div>
          <div className="space-y-1 p-2.5 font-mono text-[7.5px] leading-relaxed text-violet-200/80 sm:p-3 sm:text-[10px]">
            <p>
              &#123; <span className="text-[#C084FC]">&quot;app&quot;</span>:{' '}
              <span className="text-[#6EE7B7]">&quot;Restaurant POS&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-[#C084FC]">&quot;platform&quot;</span>:{' '}
              <span className="text-[#6EE7B7]">&quot;windows-offline&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-[#C084FC]">&quot;panels&quot;</span>:{' '}
              <span className="text-[#6EE7B7]">&quot;cashier, manager, owner&quot;</span>,
            </p>
            <p className="pl-3">
              <span className="text-[#C084FC]">&quot;license&quot;</span>:{' '}
              <span className="text-[#6EE7B7]">&quot;machine-locked&quot;</span>,
            </p>
            <p className="hidden pl-3 text-white/35 sm:block">
              // Setup prompt + video tutorial included
            </p>
            <p>&#125;</p>
          </div>
        </div>

        {/* Floating light UI preview */}
        <div className="absolute -bottom-1 right-0 w-[52%] overflow-hidden rounded-lg border border-white/75 bg-white/[0.97] p-2 shadow-[0_20px_44px_rgba(10,4,36,0.52)] transition-transform duration-500 group-hover:translate-y-[-3px] sm:p-2.5">
          <div className="mb-1.5 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#6D4AFF]" />
              <div className="h-1.5 w-12 rounded-full bg-slate-200" />
            </div>
            <div className="h-3 w-8 rounded-full bg-[#EFE9FE]" />
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            <div className="rounded bg-[#F3EFFE] p-1.5">
              <div className="h-1 w-6 rounded bg-[#6D4AFF]/45" />
              <div className="mt-1 h-2 w-8 rounded bg-[#6D4AFF]/85" />
            </div>
            <div className="rounded bg-slate-100 p-1.5">
              <div className="h-1 w-5 rounded bg-slate-300" />
              <div className="mt-1 h-2 w-7 rounded bg-slate-400" />
            </div>
            <div className="rounded bg-emerald-50 p-1.5">
              <div className="h-1 w-5 rounded bg-emerald-300" />
              <div className="mt-1 h-2 w-6 rounded bg-emerald-500" />
            </div>
          </div>
          <div className="mt-1.5 space-y-1">
            <div className="h-1.5 w-full rounded bg-slate-100" />
            <div className="h-1.5 w-4/5 rounded bg-slate-100" />
          </div>
        </div>
      </div>

      {/* Central crisp circular Play button */}
      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div className="play-pulse flex h-13 w-13 items-center justify-center rounded-full bg-white text-[#6D4AFF] transition-transform duration-200 group-hover:scale-110 sm:h-16 sm:w-16">
          <Play className="ml-0.5 h-5.5 w-5.5 fill-[#6D4AFF] sm:ml-1 sm:h-7 sm:w-7" />
        </div>
      </div>

      {/* Bottom simulated video control strip */}
      <div className="relative z-10 flex items-center gap-2.5 bg-gradient-to-t from-black/80 via-black/38 to-transparent px-3.5 pb-2.5 pt-5 text-white/90 sm:gap-3 sm:px-4 sm:pb-3">
        <Play className="h-3.5 w-3.5 shrink-0 fill-white" />
        <Volume2 className="h-3.5 w-3.5 shrink-0" />
        <div className="relative h-1 flex-1 overflow-hidden rounded-full bg-white/30">
          <div className="h-full w-[38%] rounded-full bg-gradient-to-r from-[#C4B5FD] to-white" />
        </div>
        <span className="font-mono text-[10px] tabular-nums text-white/95 sm:text-xs">
          {duration}
        </span>
        <Settings className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
        <Maximize2 className="hidden h-3.5 w-3.5 shrink-0 sm:block" />
      </div>
    </div>
  );
}

/* Compact mini illustrations for supporting highlight cards */
export function MiniDashboardArt() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-lg border border-[#E5DDFC] bg-white p-2 shadow-xs">
      <div className="flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#6D4AFF]" />
        <div className="h-1.5 w-9 rounded bg-slate-200" />
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <div className="h-7 rounded bg-[#F2ECFE] p-1">
          <div className="h-1 w-5 rounded bg-[#6D4AFF]/55" />
          <div className="mt-1 h-1.5 w-7 rounded bg-[#6D4AFF]" />
        </div>
        <div className="h-7 rounded bg-slate-100 p-1">
          <div className="h-1 w-5 rounded bg-slate-300" />
          <div className="mt-1 h-1.5 w-6 rounded bg-slate-400" />
        </div>
      </div>
      <div className="space-y-1">
        <div className="h-1 w-full rounded bg-slate-100" />
        <div className="h-1 w-3/4 rounded bg-slate-100" />
      </div>
    </div>
  );
}

export function MiniTerminalArt() {
  return (
    <div className="flex h-full w-full flex-col rounded-lg border border-slate-700/80 bg-[#1B172E] p-2 shadow-xs">
      <div className="mb-1.5 flex items-center gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF5F57]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#FEBC2E]" />
        <span className="h-1.5 w-1.5 rounded-full bg-[#28C840]" />
      </div>
      <div className="space-y-1 font-mono text-[6.5px] leading-tight text-violet-200/85">
        <p>
          <span className="text-emerald-400">▸</span> extract pos.zip
        </p>
        <p className="text-white/50">open Antigravity IDE</p>
        <p className="text-emerald-300">✓ paste setup prompt</p>
        <p className="text-amber-300">▸ ready offline</p>
      </div>
    </div>
  );
}

export function MiniWhatsAppArt() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-lg border border-emerald-200/90 bg-white p-2 shadow-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <div className="flex h-4 w-4 items-center justify-center rounded-full bg-[#22C55E] text-white">
            <WhatsAppIcon className="h-2.5 w-2.5" />
          </div>
          <div className="h-1.5 w-8 rounded bg-slate-200" />
        </div>
        <span className="h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
      </div>
      <div className="space-y-1">
        <div className="h-3 w-4/5 rounded-md bg-slate-100" />
        <div className="ml-auto h-3.5 w-5/6 rounded-md bg-[#DCFCE7]" />
        <div className="h-2.5 w-3/5 rounded-md bg-slate-100" />
      </div>
    </div>
  );
}
