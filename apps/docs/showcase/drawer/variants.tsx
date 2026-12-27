'use client';

import { Layers, Lock, PanelRight, Sparkles } from 'lucide-react';
import { Button, Chip, Drawer, Text } from '@ideasui/react';

const VARIANTS = [
  {
    variant: 'default' as const,
    label: 'Default',
    badge: 'Rounded',
    description:
      'Edge-anchored slide-over panel with rounded inner corners, single-side border, and elevation shadow.',
    icon: PanelRight,
  },
  {
    variant: 'floating' as const,
    label: 'Floating',
    badge: 'Detached',
    description:
      'Rounded card separated from every viewport edge by a clean transparent gap (p-3 sm:p-4).',
    icon: Layers,
  },
  {
    variant: 'glass' as const,
    label: 'Glass',
    badge: 'Frosted',
    description: 'Translucent surface with backdrop blur for layered modern overlays.',
    icon: Sparkles,
  },
  {
    variant: 'flat' as const,
    label: 'Flat',
    badge: 'Sharp',
    description: 'Crisp sharp-edged flush panel without drop shadow for dense workspace layouts.',
    icon: Lock,
  },
] as const;

export function Variants() {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {VARIANTS.map((item) => {
        const Icon = item.icon;

        return (
          <Drawer key={item.variant} placement="end" size="sm" variant={item.variant}>
            <Drawer.Trigger>
              <Button variant={item.variant === 'floating' ? 'solid' : 'outline'}>
                <Icon aria-hidden="true" className="size-4" />
                {item.label}
              </Button>
            </Drawer.Trigger>
            <Drawer.Content>
              <Drawer.Header>
                <div>
                  <div className="flex items-center gap-2">
                    <Drawer.Title>{item.label} Drawer</Drawer.Title>
                    <Chip color="primary" size="sm" variant="soft">
                      {item.badge}
                    </Chip>
                  </div>
                  <Drawer.Description>{item.description}</Drawer.Description>
                </div>
              </Drawer.Header>
              <Drawer.Body className="flex flex-col gap-4">
                <div className="border-border-base bg-surface-subtle rounded-xl border p-4">
                  <Text className="text-content-muted text-xs font-medium" variant="caption">
                    Active prop
                  </Text>
                  <code className="text-content-primary mt-1 block font-mono text-sm">
                    {`variant="${item.variant}"`}
                  </code>
                </div>
                <Text className="text-content-secondary text-sm leading-relaxed" variant="body">
                  Combine <code>variant</code> with any <code>placement</code> (<code>start</code>,{' '}
                  <code>end</code>, <code>top</code>, <code>bottom</code>) and <code>backdrop</code>{' '}
                  style. Floating drawers automatically maintain an all-side transparent gap with
                  rounded corners.
                </Text>
              </Drawer.Body>
              <Drawer.Footer>
                <Drawer.CloseButton aria-label="Close drawer preview">Close</Drawer.CloseButton>
              </Drawer.Footer>
            </Drawer.Content>
          </Drawer>
        );
      })}
    </div>
  );
}
