'use client';

import { useState } from 'react';
import { Card, CardBody, CardDescription, CardTitle, Stack, Text } from '@ideasui/react';

const PLANS = [
  { id: 'free', title: 'Free', price: '$0/mo', desc: 'Personal projects and prototypes.' },
  { id: 'pro', title: 'Pro', price: '$12/mo', desc: 'Growing teams shipping fast.' },
  { id: 'team', title: 'Team', price: '$49/mo', desc: 'Enterprise scale and support.' },
] as const;

export function Pressable() {
  const [selected, setSelected] = useState<string>('pro');

  return (
    <Stack className="w-full max-w-sm" gap="3">
      {PLANS.map((plan) => (
        <Card
          key={plan.id}
          isHoverable
          isPressable
          color={selected === plan.id ? 'primary' : 'default'}
          size="sm"
          variant={selected === plan.id ? 'outlined' : 'elevated'}
          onPress={() => setSelected(plan.id)}
        >
          <CardBody>
            <div className="flex items-center justify-between">
              <CardTitle>{plan.title}</CardTitle>
              <Text color="primary" size="sm" weight="bold">
                {plan.price}
              </Text>
            </div>
            <CardDescription>{plan.desc}</CardDescription>
          </CardBody>
        </Card>
      ))}
      <Text color="secondary" size="xs">
        Selected plan: <strong>{selected}</strong>
      </Text>
    </Stack>
  );
}
