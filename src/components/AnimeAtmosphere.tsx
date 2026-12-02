import { AkatsukiCloudIcon, CrowFeatherIcon, CrowSilhouette } from './AkatsukiMotifs';

interface DriftItem {
  left: string;
  size: number;
  duration: string;
  delay: string;
  blur: string;
  kind: 'obsidian' | 'crimson' | 'crow';
  sway?: boolean;
  foreground?: boolean;
}

const DRIFT_ITEMS: DriftItem[] = [
  // Background drifting feathers & gliding crows
  { left: '6%', size: 42, duration: '18s', delay: '-2s', blur: 'blur-[0.6px]', kind: 'crimson' },
  { left: '16%', size: 34, duration: '23s', delay: '-9s', blur: 'blur-[0.3px]', kind: 'obsidian', sway: true },
  { left: '25%', size: 38, duration: '26s', delay: '-14s', blur: 'blur-[0.4px]', kind: 'crow' },
  { left: '34%', size: 46, duration: '20s', delay: '-5s', blur: 'blur-[1px]', kind: 'crimson', sway: true },
  { left: '44%', size: 30, duration: '24s', delay: '-17s', blur: 'blur-[0.3px]', kind: 'obsidian' },
  { left: '54%', size: 40, duration: '19s', delay: '-11s', blur: 'blur-[0.6px]', kind: 'crimson' },
  { left: '64%', size: 34, duration: '22s', delay: '-3s', blur: 'blur-[0.4px]', kind: 'obsidian', sway: true },
  { left: '74%', size: 44, duration: '27s', delay: '-8s', blur: 'blur-[0.5px]', kind: 'crow' },
  { left: '84%', size: 36, duration: '17s', delay: '-13s', blur: 'blur-[0.5px]', kind: 'crimson', sway: true },
  { left: '93%', size: 44, duration: '21s', delay: '-6s', blur: 'blur-[0.8px]', kind: 'obsidian' },

  // Foreground depth-of-field Itachi crow feathers softly floating past viewport edges
  { left: '10%', size: 54, duration: '16s', delay: '-4s', blur: 'blur-[1.2px]', kind: 'crimson', sway: true, foreground: true },
  { left: '30%', size: 38, duration: '22s', delay: '-12s', blur: 'blur-[0.3px]', kind: 'obsidian', foreground: true },
  { left: '60%', size: 48, duration: '19s', delay: '-7s', blur: 'blur-[1px]', kind: 'obsidian', sway: true, foreground: true },
  { left: '88%', size: 58, duration: '15s', delay: '-1s', blur: 'blur-[1.4px]', kind: 'crimson', foreground: true },
];

export function AnimeAtmosphere() {
  const backdropItems = DRIFT_ITEMS.filter((item) => !item.foreground);
  const foregroundItems = DRIFT_ITEMS.filter((item) => item.foreground);

  return (
    <>
      {/* Background atmosphere layer (behind cards) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        {/* Atmospheric smoky mist */}
        <div className="ambient-hero-glow absolute inset-0" />

        {/* Akatsuki crimson moonlight aura */}
        <div className="absolute -top-24 right-8 h-96 w-96 rounded-full bg-red-700/15 blur-3xl dark:bg-red-600/20" />
        <div className="absolute bottom-8 left-1/4 h-80 w-80 rounded-full bg-red-900/12 blur-3xl dark:bg-red-800/16" />

        {/* Visible, glowing Akatsuki cloud motifs */}
        <div className="animate-cloud-float absolute top-14 right-8 opacity-25 drop-shadow-[0_0_24px_rgba(220,38,38,0.45)] dark:opacity-30">
          <AkatsukiCloudIcon className="h-32 w-56" />
        </div>
        <div
          style={{ animationDelay: '-5s' }}
          className="animate-cloud-float absolute top-[44%] left-72 hidden opacity-20 drop-shadow-[0_0_20px_rgba(220,38,38,0.4)] lg:block dark:opacity-25"
        >
          <AkatsukiCloudIcon className="h-24 w-44 -rotate-6" />
        </div>
        <div
          style={{ animationDelay: '-9s' }}
          className="animate-cloud-float absolute right-16 bottom-16 opacity-22 drop-shadow-[0_0_22px_rgba(220,38,38,0.4)] dark:opacity-28"
        >
          <AkatsukiCloudIcon className="h-28 w-48 rotate-3" />
        </div>

        {/* Backdrop drifting Itachi crow feathers & gliding crows */}
        {backdropItems.map((item, idx) => (
          <div
            key={`bg-${idx}`}
            style={{
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
            className={`${
              item.sway ? 'animate-feather-sway' : 'animate-feather'
            } absolute -top-20 ${item.blur}`}
          >
            {item.kind === 'crow' ? (
              <CrowSilhouette className="h-full w-full text-stone-900/55 drop-shadow-[0_0_10px_rgba(220,38,38,0.35)] dark:text-zinc-300/45" />
            ) : (
              <CrowFeatherIcon
                variant={item.kind}
                className="h-full w-full drop-shadow-[0_4px_12px_rgba(220,38,38,0.32)]"
              />
            )}
          </div>
        ))}
      </div>

      {/* Subtle foreground depth-of-field Itachi crow feathers (non-blocking) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden select-none"
      >
        {foregroundItems.map((item, idx) => (
          <div
            key={`fg-${idx}`}
            style={{
              left: item.left,
              width: `${item.size}px`,
              height: `${item.size}px`,
              animationDuration: item.duration,
              animationDelay: item.delay,
            }}
            className={`${
              item.sway ? 'animate-feather-sway-fg' : 'animate-feather-fg'
            } absolute -top-20 ${item.blur}`}
          >
            <CrowFeatherIcon
              variant={item.kind === 'crimson' ? 'crimson' : 'obsidian'}
              className="h-full w-full drop-shadow-[0_6px_16px_rgba(185,28,28,0.45)]"
            />
          </div>
        ))}
      </div>
    </>
  );
}
