import { Code2, Globe, Layers, Palette, ShieldCheck, Zap } from 'lucide-react';
import { cn } from '@ideasui/utils';

const CLAIM_ITEMS = [
  {
    label: 'React Aria primitives',
    detail: 'Keyboard, focus, and ARIA built in.',
    icon: ShieldCheck,
  },
  {
    label: 'OKLCH design tokens',
    detail: 'Light, dark, and custom brand themes.',
    icon: Palette,
  },
  {
    label: 'Tailwind CSS v4',
    detail: 'Semantic utilities and clean tv() recipes.',
    icon: Layers,
  },
  {
    label: 'TypeScript native',
    detail: 'Typed props, slots, and forwarded refs.',
    icon: Code2,
  },
  {
    label: 'Tree-shakeable ESM',
    detail: 'Install everything or pick single packages.',
    icon: Zap,
  },
  {
    label: 'MIT open source',
    detail: 'Free for personal and commercial apps.',
    icon: Globe,
  },
] as const;

function getCellPadding(index: number) {
  const desktopCol = index % 3;
  const tabletCol = index % 2;

  return cn(
    desktopCol === 0 && 'ps-0 pe-6',
    desktopCol === 1 && 'px-6',
    desktopCol === 2 && 'ps-6 pe-0',
    tabletCol === 0 ? 'max-lg:ps-0 max-lg:pe-6' : 'max-lg:ps-6 max-lg:pe-0',
    'max-sm:px-0',
  );
}

/** Clean hairline-divided capability grid bridging the demo and live gallery. */
export function MarqueeStrip() {
  return (
    <section
      aria-label="Key capabilities"
      className="bg-background pb-24 max-lg:pb-18 max-sm:pb-14"
    >
      <div className="mx-auto max-w-7xl px-6 max-sm:px-4">
        <div className="border-border-base border-y">
          <ul className="bg-border-base grid grid-cols-3 gap-px max-lg:grid-cols-2 max-sm:grid-cols-1">
            {CLAIM_ITEMS.map(({ label, detail, icon: Icon }, index) => (
              <li
                key={label}
                className={cn(
                  'bg-background flex items-center gap-4 py-6 max-sm:py-4',
                  getCellPadding(index),
                )}
              >
                <span
                  aria-hidden="true"
                  className="bg-primary/12 text-primary inline-flex size-9 shrink-0 items-center justify-center rounded-xl"
                >
                  <Icon className="size-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-content-primary text-[15px] leading-snug font-semibold tracking-[-0.01em]">
                    {label}
                  </p>
                  <p className="text-content-secondary mt-0.5 text-[13px] leading-relaxed">
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
