import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';
import type { LinkRenderProps } from '../src';

import { Link } from '../src';

const meta: Meta<typeof Link> = {
  title: 'Components/Link',
  component: Link,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Link>;

function SettingsIcon(): JSX.Element {
  return (
    <svg aria-hidden="true" fill="currentColor" height="16" viewBox="0 0 16 16" width="16">
      <path d="M8 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
      <path
        d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zM2 8a6 6 0 1 1 12 0A6 6 0 0 1 2 8z"
        fillRule="evenodd"
      />
    </svg>
  );
}

function renderMockNextLink({ children, ...props }: LinkRenderProps): JSX.Element {
  return (
    <a {...props} data-nextjs-link="true">
      {children}
    </a>
  );
}

export const Default: Story = {
  render: () => <Link href="/about">About us</Link>,
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      {(['default', 'underline', 'hover-underline', 'ghost'] as const).map((variant) => (
        <Link key={variant} href={`#${variant}`} variant={variant}>
          {variant.charAt(0).toUpperCase() + variant.slice(1)} link
        </Link>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      {(['primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Link key={color} color={color} href={`#${color}`}>
          {color.charAt(0).toUpperCase() + color.slice(1)}
        </Link>
      ))}
    </div>
  ),
};

export const InheritColor: Story = {
  render: () => (
    <p className="text-success text-sm">
      Your account is active.{' '}
      <Link color="inherit" href="/billing" variant="underline">
        Manage billing
      </Link>
    </p>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-baseline gap-6">
      <Link href="#sm" size="sm">
        Small
      </Link>
      <Link href="#md" size="md">
        Medium
      </Link>
      <Link href="#lg" size="lg">
        Large
      </Link>
      <Link href="#inherit">Inherited</Link>
    </div>
  ),
};

export const External: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link isExternal href="https://github.com">
        GitHub (sr-only hint only)
      </Link>
      <Link isExternal showExternalIcon href="https://github.com">
        GitHub (with visible icon)
      </Link>
      <Link isExternal showExternalIcon href="https://example.com" rel="nofollow">
        Nofollow external link
      </Link>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link isDisabled href="/premium">
        Premium feature (disabled)
      </Link>
      <Link isDisabled color="neutral" href="/premium" variant="underline">
        Disabled neutral underline
      </Link>
    </div>
  ),
};

export const Bold: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link isBold href="#bold">
        Bold primary link
      </Link>
      <Link isBold color="neutral" href="#bold-neutral" variant="underline">
        Bold neutral underline
      </Link>
    </div>
  ),
};

export const Block: Story = {
  render: () => (
    <div className="border-border-base w-64 overflow-hidden rounded-md border">
      {['Dashboard', 'Settings', 'Billing', 'Sign out'].map((label) => (
        <Link
          key={label}
          isBlock
          className="hover:bg-surface-muted px-4 py-2.5"
          color="neutral"
          href={`#${label.toLowerCase()}`}
          variant="ghost"
        >
          {label}
        </Link>
      ))}
    </div>
  ),
};

export const IconOnly: Story = {
  render: () => (
    <div className="flex gap-4">
      <Link aria-label="Open settings" href="/settings">
        <SettingsIcon />
      </Link>
      <Link aria-label="Open settings" color="neutral" href="/settings">
        <SettingsIcon />
      </Link>
    </div>
  ),
};

export const Download: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link download="Q4-Report.pdf" href="/report.pdf">
        Download Q4 Report (PDF, 2.4 MB)
      </Link>
      <Link download color="neutral" href="/data.csv" variant="underline">
        Export data as CSV
      </Link>
    </div>
  ),
};

export const NextJsIntegration: Story = {
  render: () => (
    <div className="flex flex-col gap-3">
      <Link as={renderMockNextLink} href="/dashboard">
        Dashboard (Next.js Link)
      </Link>
      <Link isExternal showExternalIcon as={renderMockNextLink} href="https://example.com">
        External via Next.js Link
      </Link>
    </div>
  ),
};

export const InBodyCopy: Story = {
  render: () => (
    <p className="text-content-primary max-w-prose text-sm leading-relaxed">
      IdeasUI is built on a{' '}
      <Link href="/docs/tokens" variant="underline">
        semantic token system
      </Link>{' '}
      using OKLCH color spaces. Read the{' '}
      <Link href="/docs/getting-started" variant="underline">
        getting started guide
      </Link>{' '}
      or explore the{' '}
      <Link isExternal showExternalIcon href="https://github.com/ideasui" variant="underline">
        GitHub repository
      </Link>{' '}
      to contribute.
    </p>
  ),
};

export const Breadcrumb: Story = {
  render: () => (
    <nav aria-label="Breadcrumb">
      <ol className="flex items-center gap-1 text-sm">
        <li>
          <Link color="neutral" href="/" variant="default">
            Home
          </Link>
        </li>
        <li aria-hidden="true" className="text-content-tertiary">
          /
        </li>
        <li>
          <Link color="neutral" href="/components" variant="default">
            Components
          </Link>
        </li>
        <li aria-hidden="true" className="text-content-tertiary">
          /
        </li>
        <li>
          <span aria-current="page" className="text-content-primary font-medium">
            Link
          </span>
        </li>
      </ol>
    </nav>
  ),
};

export const Playground: Story = {
  args: {
    href: '#playground',
    variant: 'hover-underline',
    color: 'primary',
    isExternal: false,
    showExternalIcon: false,
    isDisabled: false,
    isBold: false,
    isBlock: false,
    children: 'Link text',
  },
  render: (args) => <Link {...args} />,
};
