import { Code2, Globe, Layers, Palette, ShieldCheck, Zap } from 'lucide-react';

const CLAIM_ITEMS = [
  { label: 'React Aria primitives', icon: ShieldCheck },
  { label: 'Tree-shakeable ESM', icon: Zap },
  { label: 'MIT open source', icon: Globe },
  { label: 'Tailwind CSS v4', icon: Layers },
  { label: 'TypeScript native', icon: Code2 },
  { label: 'OKLCH tokens', icon: Palette },
] as const;

/** Quiet static capability strip with >= 13px text. */
export function MarqueeStrip() {
  return (
    <section
      aria-label="Key capabilities"
      className="border-border-base bg-surface-subtle/60 border-y py-4"
    >
      <ul className="mx-auto flex max-w-7xl scrollbar-none flex-wrap items-center justify-center gap-x-7 gap-y-2 px-6 max-sm:flex-nowrap max-sm:justify-start max-sm:overflow-x-auto max-sm:px-4">
        {CLAIM_ITEMS.map(({ label, icon: Icon }) => (
          <li
            key={label}
            className="text-content-secondary inline-flex shrink-0 items-center gap-2 text-[13px] font-medium whitespace-nowrap"
          >
            <Icon aria-hidden="true" className="text-content-tertiary size-4 shrink-0" />
            <span>{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
