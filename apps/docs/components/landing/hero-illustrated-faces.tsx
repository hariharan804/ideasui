'use client';

/**
 * Three overlapping, slightly tilted decorative illustrated portraits
 * sized relative to the hero headline (`em` units). Gently fans out on hover
 * when reduced motion is not requested.
 */
export function HeroIllustratedFaces() {
  return (
    <span
      aria-hidden="true"
      className="hero-faces mx-[0.06em] inline-flex items-center align-middle"
    >
      {/* Portrait 1 — glasses & dark bob on soft lavender */}
      <svg
        aria-hidden="true"
        className="hero-face hero-face--left ring-surface-subtle size-[0.82em] shrink-0 rounded-full ring-[0.045em]"
        focusable="false"
        viewBox="0 0 64 64"
      >
        <circle cx="32" cy="32" fill="#E6E7FB" r="32" />
        <path
          d="M16 32c0-10.5 7.2-18 16-18s16 7.5 16 18v10c0 2-1.5 3.5-3.5 3.5h-25C17.5 45.5 16 44 16 42V32Z"
          fill="#25243A"
        />
        <path d="M14 64c2-11 9.5-17 18-17s16 6 18 17H14Z" fill="#4B45E5" />
        <rect fill="#E8B998" height="10" rx="4" width="10" x="27" y="42" />
        <ellipse cx="32" cy="31" fill="#F2C8A8" rx="12" ry="13.5" />
        <path
          d="M20 27c2-7 6.5-10.5 12-10.5 6 0 10.2 3.8 12 10.5-3.5-2.8-6.8-4-11-4-4.5 0-8.6 1.1-13 4Z"
          fill="#25243A"
        />
        <circle cx="27" cy="31.5" fill="none" r="4" stroke="#25243A" strokeWidth="1.6" />
        <circle cx="37" cy="31.5" fill="none" r="4" stroke="#25243A" strokeWidth="1.6" />
        <path d="M31 31.5h2" stroke="#25243A" strokeWidth="1.6" />
        <circle cx="27" cy="31.5" fill="#25243A" r="1.4" />
        <circle cx="37" cy="31.5" fill="#25243A" r="1.4" />
        <path
          d="M27.5 37.8c2.2 2.4 6.8 2.4 9 0"
          fill="none"
          stroke="#8C4E3C"
          strokeLinecap="round"
          strokeWidth="1.8"
        />
        <circle cx="23.5" cy="36" fill="#E89E8E" opacity="0.55" r="2.1" />
        <circle cx="40.5" cy="36" fill="#E89E8E" opacity="0.55" r="2.1" />
      </svg>

      {/* Portrait 2 — natural curls & warm grin on soft sage */}
      <svg
        aria-hidden="true"
        className="hero-face hero-face--center ring-surface-subtle relative z-10 -ms-[0.1em] size-[0.86em] shrink-0 rounded-full ring-[0.045em]"
        focusable="false"
        viewBox="0 0 64 64"
      >
        <circle cx="32" cy="32" fill="#DFF3E9" r="32" />
        <circle cx="20" cy="23" fill="#1F1D24" r="7.5" />
        <circle cx="27" cy="17" fill="#1F1D24" r="8" />
        <circle cx="37" cy="17" fill="#1F1D24" r="8" />
        <circle cx="44" cy="23" fill="#1F1D24" r="7.5" />
        <circle cx="19" cy="31" fill="#1F1D24" r="5.5" />
        <circle cx="45" cy="31" fill="#1F1D24" r="5.5" />
        <path d="M13 64c2-11.5 10-17 19-17s17 5.5 19 17H13Z" fill="#1E7B64" />
        <rect fill="#7F4F36" height="10" rx="4" width="10" x="27" y="42" />
        <circle cx="20" cy="32" fill="#8C593E" r="3.2" />
        <circle cx="44" cy="32" fill="#8C593E" r="3.2" />
        <ellipse cx="32" cy="31.5" fill="#9A6447" rx="12.2" ry="13.5" />
        <path
          d="M24.2 26.8c1.4-1 3.2-1 4.6 0M35.2 26.8c1.4-1 3.2-1 4.6 0"
          fill="none"
          stroke="#1F1D24"
          strokeLinecap="round"
          strokeWidth="1.6"
        />
        <circle cx="26.5" cy="31" fill="#1F1D24" r="1.7" />
        <circle cx="37.5" cy="31" fill="#1F1D24" r="1.7" />
        <path d="M26.5 36.8c2.6 3.5 8.4 3.5 11 0H26.5Z" fill="#FFFFFF" />
        <path
          d="M26.5 36.8c2.6 3.5 8.4 3.5 11 0"
          fill="none"
          stroke="#532B1D"
          strokeLinecap="round"
          strokeWidth="1.4"
        />
        <circle cx="20" cy="35.8" fill="#F2BE54" r="1.4" />
      </svg>

      {/* Portrait 3 — swept hair & terracotta sweater on soft apricot */}
      <svg
        aria-hidden="true"
        className="hero-face hero-face--right ring-surface-subtle -ms-[0.1em] size-[0.82em] shrink-0 rounded-full ring-[0.045em]"
        focusable="false"
        viewBox="0 0 64 64"
      >
        <circle cx="32" cy="32" fill="#FCEAD8" r="32" />
        <path d="M14 64c2-11 9.5-17 18-17s16 6 18 17H14Z" fill="#D46B43" />
        <rect fill="#D9A079" height="10" rx="4" width="10" x="27" y="42" />
        <circle cx="20" cy="32.5" fill="#E3AD87" r="3" />
        <circle cx="44" cy="32.5" fill="#E3AD87" r="3" />
        <ellipse cx="32" cy="31.5" fill="#EBC09C" rx="12" ry="13.2" />
        <path
          d="M19.5 28c0-9 5.5-14 13-14 6.8 0 12 4.5 12 13 0 2.5-.6 3.2-1.6 3.2-.5-4.5-3.2-8-7.5-8.5-4.2-.5-8.4 1.2-13.5 5.2-.9.7-1.6 2.5-2.4 1.1Z"
          fill="#3B2B25"
        />
        <circle cx="27" cy="31.5" fill="#2E2320" r="1.6" />
        <path
          d="M35 31.2c1.2-1.5 3.3-1.5 4.5 0"
          fill="none"
          stroke="#2E2320"
          strokeLinecap="round"
          strokeWidth="1.9"
        />
        <path
          d="M27.2 37.5c2.4 2.5 7.2 2.5 9.6 0"
          fill="none"
          stroke="#7D4331"
          strokeLinecap="round"
          strokeWidth="1.9"
        />
        <circle cx="23.5" cy="36" fill="#E59882" opacity="0.5" r="2" />
        <circle cx="40.5" cy="36" fill="#E59882" opacity="0.5" r="2" />
      </svg>
    </span>
  );
}
