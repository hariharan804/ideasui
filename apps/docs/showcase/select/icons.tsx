'use client';

import type { JSX } from 'react';

import { Cloud, Database, Globe, Server } from 'lucide-react';
import { Chip, Select } from '@ideasui/react';

const REGIONS = [
  {
    id: 'us-east',
    label: 'US East',
    description: 'Virginia (iad1)',
    startContent: <Globe className="size-4" />,
    endContent: (
      <Chip color="success" size="sm" variant="soft">
        Fast
      </Chip>
    ),
  },
  {
    id: 'eu-west',
    label: 'EU West',
    description: 'Dublin (dub1)',
    startContent: <Cloud className="size-4" />,
  },
  {
    id: 'ap-south',
    label: 'AP South',
    description: 'Mumbai (bom1)',
    startContent: <Server className="size-4" />,
  },
];

export function Icons(): JSX.Element {
  return (
    <div className="w-full max-w-xs">
      <Select
        defaultSelectedKey="us-east"
        items={REGIONS}
        label="Deployment Region"
        startContent={<Database className="size-4" />}
      />
    </div>
  );
}
