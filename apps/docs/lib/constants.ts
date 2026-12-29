import type { FaqItem } from '@/components/seo';

import { COMPONENT_COUNT } from '@/components-registry';

/**
 * Frequently asked questions for the IdeasUI homepage structured data.
 * Kept aligned with verified on-page content and current beta test coverage.
 */
export const HOME_FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'What is IdeasUI?',
    answer: `IdeasUI is an open-source React component library maintained by Ideas2Logic with ${COMPONENT_COUNT} documented components built on React Aria, TypeScript, Tailwind CSS v4, and OKLCH tokens. Packages are currently in early beta.`,
  },
  {
    question: 'Does IdeasUI support Tailwind CSS v4?',
    answer:
      'Yes. IdeasUI uses Tailwind CSS v4 theme variables and Tailwind Variants (tv), with standalone CSS recipes available for projects that do not use Tailwind.',
  },
  {
    question: 'How is accessibility tested?',
    answer:
      'Core interactive components use React Aria primitives and visible keyboard focus rings. All 43 component packages have unit tests; 8 packages currently run automated vitest-axe checks, and 35 do not yet have automated axe assertions. No formal WCAG audit or VPAT has been completed.',
  },
  {
    question: 'Can I use IdeasUI with Next.js and React 19?',
    answer:
      'Yes. IdeasUI works with Next.js 16, React 19, Vite, and React Router, and supports installing either @ideasui/react or individual component packages.',
  },
  {
    question: 'Is IdeasUI free and open-source?',
    answer:
      'Yes. IdeasUI is open source under the MIT license for personal and commercial projects.',
  },
] as const;
