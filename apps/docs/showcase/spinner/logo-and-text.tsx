'use client';

import type { JSX } from 'react';

import { Spinner } from '@ideasui/react';

function BrandMark(): JSX.Element {
  return (
    <svg aria-hidden="true" className="size-full" fill="none" viewBox="0 0 21 32">
      <path
        d="M6.60764 3.14305C6.60764 4.87891 5.20136 6.2861 3.46663 6.2861C1.73189 6.2861 0.325613 4.87891 0.325613 3.14305C0.325613 1.40719 1.73189 0 3.46663 0C5.20136 0 6.60764 1.40719 6.60764 3.14305Z"
        fill="currentColor"
      />
      <path
        d="M20.6822 9.80994H13.7491C13.7491 9.80313 13.749 9.79632 13.749 9.7895C13.749 6.20214 16.8032 3.26164 20.6822 2.98982V9.80994Z"
        fill="currentColor"
      />
      <path
        d="M13.749 9.33959H20.6821C20.6821 9.3464 20.6822 9.35321 20.6822 9.36003C20.6822 12.9474 17.628 15.8879 13.749 16.1597L13.749 9.33959Z"
        fill="currentColor"
      />
      <path
        d="M6.93325 13.5973C6.93325 15.5131 5.38119 17.0662 3.46663 17.0662C1.55206 17.0662 0 15.5131 0 13.5973C0 11.6815 1.55206 10.1285 3.46663 10.1285C5.38119 10.1285 6.93325 11.6815 6.93325 13.5973Z"
        fill="currentColor"
      />
      <path
        d="M20.6822 21.7698C20.6822 27.4198 16.105 32 10.4586 32H10.2236C4.57726 32 0 27.4198 0 21.7698V13.421H6.93325V21.6522C6.93325 23.5355 8.45901 25.0623 10.3411 25.0623C12.2232 25.0623 13.749 23.5355 13.749 21.6522V17.7399C16.9759 17.3879 19.6413 15.3701 20.6822 12.6564V21.7698Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function LogoAndText(): JSX.Element {
  return (
    <div className="flex flex-wrap items-center justify-center gap-12">
      <Spinner label="Logo pulse" logo={<BrandMark />} size="xl" variant="logo" />
      <Spinner
        classNames={{ indicator: 'size-24' }}
        label="Logo ring"
        logo={<BrandMark />}
        size="xl"
        variant="logo-ring"
      />
      <Spinner label="Logo + Ring" logo={<BrandMark />} size="xl" variant="ring" />
      <Spinner
        circleText="IDEASUI • LOADING • "
        classNames={{ indicator: 'size-24' }}
        label="Text circle + Logo"
        logo={<BrandMark />}
        size="xl"
        variant="text-circle"
      />
      <Spinner
        circleText="Generating response..."
        label="Loading text"
        size="xl"
        variant="loading-text"
      />
      <Spinner circleText="Shimmer" label="Shimmer text" size="xl" variant="shimmer-text" />
      <Spinner label="Comet" size="xl" variant="comet" />
      <Spinner label="Infinity loop" size="xl" variant="infinity" />
    </div>
  );
}
