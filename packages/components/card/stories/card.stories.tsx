import type { Meta, StoryObj } from '@storybook/react-vite';
import type { JSX } from 'react';

import { useState } from 'react';

import {
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardTitle,
} from '../src';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
};

export default meta;

type Story = StoryObj<typeof Card>;

function PressableDemo(): JSX.Element {
  const [selected, setSelected] = useState<string | null>(null);
  const plans = [
    { id: 'free', title: 'Free', price: '$0/mo', desc: 'For personal projects.' },
    { id: 'pro', title: 'Pro', price: '$12/mo', desc: 'For growing teams.' },
    { id: 'team', title: 'Team', price: '$49/mo', desc: 'For large organizations.' },
  ];

  return (
    <div className="flex max-w-sm flex-col gap-3">
      {plans.map((plan) => (
        <Card
          key={plan.id}
          isHoverable
          isPressable
          color={selected === plan.id ? 'primary' : 'default'}
          variant={selected === plan.id ? 'outlined' : 'elevated'}
          onPress={() => setSelected(plan.id)}
        >
          <CardBody>
            <div className="flex items-center justify-between">
              <CardTitle>{plan.title}</CardTitle>
              <span className="text-primary text-sm font-bold">{plan.price}</span>
            </div>
            <CardDescription>{plan.desc}</CardDescription>
          </CardBody>
        </Card>
      ))}
      {selected ? (
        <p className="text-content-secondary text-sm">
          Selected: <strong>{selected}</strong>
        </p>
      ) : null}
    </div>
  );
}

export const Default: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardBody>
        <CardTitle>Card title</CardTitle>
        <CardDescription>
          A simple card with a title and description. No media, no header, no footer.
        </CardDescription>
      </CardBody>
    </Card>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-6">
      {(['elevated', 'outlined', 'filled', 'ghost'] as const).map((variant) => (
        <Card key={variant} variant={variant}>
          <CardBody>
            <CardTitle>{variant.charAt(0).toUpperCase() + variant.slice(1)}</CardTitle>
            <CardDescription>variant=&quot;{variant}&quot;</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-3 gap-4">
      {(['default', 'primary', 'neutral', 'success', 'warning', 'danger'] as const).map((color) => (
        <Card key={color} color={color} variant="outlined">
          <CardBody>
            <CardTitle>{color}</CardTitle>
            <CardDescription>color=&quot;{color}&quot;</CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex max-w-sm flex-col gap-6">
      {(['sm', 'md', 'lg'] as const).map((size) => (
        <Card key={size} size={size}>
          <CardBody>
            <CardTitle>Size: {size}</CardTitle>
            <CardDescription>
              Padding and typography scale for size=&quot;{size}&quot;.
            </CardDescription>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

export const WithMedia: Story = {
  render: () => (
    <Card isHoverable className="max-w-sm">
      <CardMedia
        isZoomed
        alt="Mountain landscape"
        aspectRatio="16/9"
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600"
      />
      <CardBody>
        <CardTitle>Mountain landscape</CardTitle>
        <CardDescription lineClamp={2}>
          A breathtaking view of snow-capped mountains at golden hour. The light catches every peak
          perfectly.
        </CardDescription>
      </CardBody>
      <CardFooter justify="between">
        <span className="text-content-secondary text-xs">Photography</span>
        <span className="text-primary cursor-pointer text-xs font-medium">View full</span>
      </CardFooter>
    </Card>
  ),
};

export const Hoverable: Story = {
  render: () => (
    <div className="flex gap-6">
      <Card isHoverable className="max-w-xs">
        <CardBody>
          <CardTitle>Hover me</CardTitle>
          <CardDescription>Lifts on hover with shadow upgrade.</CardDescription>
        </CardBody>
      </Card>
      <Card isHoverable className="max-w-xs" variant="outlined">
        <CardBody>
          <CardTitle>Outlined hover</CardTitle>
          <CardDescription>Adds shadow + stronger border on hover.</CardDescription>
        </CardBody>
      </Card>
    </div>
  ),
};

export const Pressable: Story = {
  render: () => <PressableDemo />,
};

export const Linkable: Story = {
  render: () => (
    <div className="grid max-w-2xl grid-cols-2 gap-6">
      {[
        { href: '#blog-1', title: 'Getting started with IdeasUI', tag: 'Tutorial', date: 'Jan 12' },
        { href: '#blog-2', title: 'OKLCH color tokens explained', tag: 'Design', date: 'Jan 18' },
        { href: '#blog-3', title: 'Building accessible components', tag: 'A11y', date: 'Jan 24' },
        {
          href: '#blog-4',
          title: 'Tailwind Variants deep dive',
          tag: 'Engineering',
          date: 'Feb 1',
        },
      ].map((post) => (
        <Card key={post.href} isHoverable isLinkable href={post.href}>
          <CardBody>
            <div className="mb-1 flex items-center gap-2">
              <span className="text-primary text-xs font-medium">{post.tag}</span>
              <span className="text-content-tertiary text-xs">·</span>
              <span className="text-content-tertiary text-xs">{post.date}</span>
            </div>
            <CardTitle as="h2">{post.title}</CardTitle>
          </CardBody>
        </Card>
      ))}
    </div>
  ),
};

export const WithHeaderFooter: Story = {
  render: () => (
    <Card className="max-w-sm">
      <CardHeader hasDivider>
        <div className="flex-1">
          <CardTitle>Account settings</CardTitle>
          <p className="text-content-secondary mt-0.5 text-xs">Manage your preferences</p>
        </div>
        <span className="text-content-tertiary text-xs">v2.1</span>
      </CardHeader>
      <CardBody>
        <CardDescription>
          Update your profile information, notification preferences, and security settings.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="end">
        <button
          className="text-content-secondary hover:bg-surface-muted rounded-md px-3 py-1.5 text-sm"
          type="button"
        >
          Cancel
        </button>
        <button
          className="bg-primary text-on-primary rounded-md px-3 py-1.5 text-sm font-medium"
          type="button"
        >
          Save changes
        </button>
      </CardFooter>
    </Card>
  ),
};

export const ProductCard: Story = {
  render: () => (
    <Card isHoverable className="max-w-xs">
      <CardMedia
        isZoomed
        alt="Premium watch"
        aspectRatio="4/3"
        src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
      />
      <CardBody>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>Premium Watch</CardTitle>
          <span className="text-success bg-success-subtle shrink-0 rounded-full px-2 py-0.5 text-xs font-medium">
            In stock
          </span>
        </div>
        <CardDescription lineClamp={2}>
          Swiss-made automatic movement with sapphire crystal glass and leather strap.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="between">
        <span className="text-content-primary text-lg font-bold">$299</span>
        <button
          className="bg-primary text-on-primary rounded-lg px-4 py-1.5 text-sm font-medium"
          type="button"
        >
          Add to cart
        </button>
      </CardFooter>
    </Card>
  ),
};

export const ProfileCard: Story = {
  render: () => (
    <Card className="max-w-xs" variant="elevated">
      <CardMedia
        alt="Jane Doe profile photo"
        aspectRatio="1/1"
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400"
      />
      <CardBody>
        <div className="text-center">
          <CardTitle as="h2">Jane Doe</CardTitle>
          <p className="text-primary mt-0.5 text-sm font-medium">Product Designer</p>
          <CardDescription className="mt-2 text-center">
            Crafting beautiful, accessible interfaces at IdeasUI.
          </CardDescription>
        </div>
      </CardBody>
      <CardFooter hasDivider justify="center">
        <button
          className="text-content-secondary border-border-base rounded-lg border px-4 py-1.5 text-sm"
          type="button"
        >
          Follow
        </button>
        <button
          className="bg-primary text-on-primary rounded-lg px-4 py-1.5 text-sm font-medium"
          type="button"
        >
          Message
        </button>
      </CardFooter>
    </Card>
  ),
};

export const Glassmorphism: Story = {
  render: () => (
    <div
      className="rounded-2xl p-12"
      style={{
        background: 'linear-gradient(135deg, oklch(0.6 0.2 260), oklch(0.5 0.25 300))',
      }}
    >
      <Card isBlurred className="max-w-sm border border-white/20 bg-white/10" variant="filled">
        <CardBody>
          <CardTitle className="text-on-primary">Frosted glass card</CardTitle>
          <CardDescription className="text-on-primary/80">
            Modern glassmorphism effect using backdrop-filter blur. Works best over colorful or
            image backgrounds.
          </CardDescription>
        </CardBody>
        <CardFooter>
          <button
            className="text-on-primary border-on-primary/30 rounded-lg border px-4 py-1.5 text-sm font-medium"
            type="button"
          >
            Learn more
          </button>
        </CardFooter>
      </Card>
    </div>
  ),
};

export const Disabled: Story = {
  render: () => (
    <div className="flex gap-6">
      <Card isDisabled className="max-w-xs">
        <CardBody>
          <CardTitle>Static disabled</CardTitle>
          <CardDescription>This card is disabled.</CardDescription>
        </CardBody>
      </Card>
      <Card isDisabled isPressable className="max-w-xs" onPress={() => {}}>
        <CardBody>
          <CardTitle>Pressable disabled</CardTitle>
          <CardDescription>Cannot be pressed.</CardDescription>
        </CardBody>
      </Card>
    </div>
  ),
};

export const Playground: Story = {
  args: {
    variant: 'elevated',
    color: 'default',
    size: 'md',
    radius: 'xl',
    isHoverable: false,
    isPressable: false,
    isDisabled: false,
    isBlurred: false,
  },
  render: (args) => (
    <Card {...args} className="max-w-sm">
      <CardBody>
        <CardTitle>Playground card</CardTitle>
        <CardDescription>Adjust controls to explore variants.</CardDescription>
      </CardBody>
    </Card>
  ),
};
