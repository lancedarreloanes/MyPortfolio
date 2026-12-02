/**
 * Tasteful, minimalist vector motifs inspired by Itachi Uchiha & Akatsuki
 * for subtle editorial framing and background atmosphere.
 */

export function AkatsukiCloudIcon({ className = 'h-7 w-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 68"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M28 52 C14 52 8 42 12 31 C16 21 27 18 35 22 C38 11 50 6 62 10 C71 13 76 20 77 27 C84 22 95 23 102 30 C109 38 106 52 92 52 Z"
        fill="#DC2626"
        stroke="#FAFAFA"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <path
        d="M36 42 C32 42 29 38 31 34 C33 30 39 31 41 35"
        stroke="#FAFAFA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M68 41 C72 41 75 37 73 33 C71 29 65 30 63 34"
        stroke="#FAFAFA"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MangekyoCrest({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="22" fill="currentColor" fillOpacity="0.14" />
      {/* Three curved pinwheel blades */}
      <path
        d="M32 32 C28 20 32 10 38 12 C42 14 38 24 32 32 Z"
        fill="currentColor"
      />
      <path
        d="M32 32 C44 34 51 42 46 47 C42 51 35 42 32 32 Z"
        fill="currentColor"
      />
      <path
        d="M32 32 C22 40 13 42 14 35 C15 30 25 30 32 32 Z"
        fill="currentColor"
      />
      <circle cx="32" cy="32" r="4.5" fill="#09090B" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function CrowSilhouette({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 38 C18 28 28 26 36 30 C41 21 48 14 58 12 C51 20 47 26 44 34 C49 38 54 44 58 50 C48 47 41 42 35 38 C28 41 20 44 10 49 C14 44 14 41 8 38 Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Detailed notched Itachi Uchiha crow feather (obsidian-black or Tsukuyomi crimson)
 */
export function CrowFeatherIcon({
  variant = 'obsidian',
  className = 'h-10 w-10',
}: {
  variant?: 'obsidian' | 'crimson';
  className?: string;
}) {
  const isCrimson = variant === 'crimson';

  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Asymmetric ragged crow feather vane with realistic barb splits */}
      <path
        d="M68 8 C56 10 44 16 35 25 L41 24 L31 30 C25 36 20 43 16 51 L22 48 L14 56 C13 58 12 60 11 63 C16 61 21 58 26 54 L23 51 L30 51 C38 45 45 38 51 30 L47 30 L55 25 C61 19 65 14 68 8 Z"
        fill={isCrimson ? '#B91C1C' : '#18181B'}
        stroke={isCrimson ? '#F87171' : '#DC2626'}
        strokeWidth="1.2"
        strokeLinejoin="round"
        fillOpacity={isCrimson ? '0.92' : '0.94'}
        strokeOpacity={isCrimson ? '0.65' : '0.55'}
      />
      {/* Secondary upper barb accent for layered plume depth */}
      <path
        d="M65 11 C53 16 40 27 25 45 C37 36 51 24 65 11 Z"
        fill={isCrimson ? '#EF4444' : '#27272A'}
        fillOpacity="0.6"
      />
      {/* Curved quill shaft (rachis) extending down to stem */}
      <path
        d="M67 9 C51 22 33 40 7 72"
        stroke={isCrimson ? '#FCA5A5' : '#A1A1AA'}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity={isCrimson ? '0.85' : '0.75'}
      />
    </svg>
  );
}
