'use client';

import type { JSX } from 'react';

import { ChevronRight, Home, Plus } from 'lucide-react';
import { Breadcrumb, Button, Card, Chip, Text } from '@ideasui/react';

export function PageHeader(): JSX.Element {
  return (
    <Card className="w-full max-w-2xl" variant="outlined">
      <Card.Body className="flex flex-col gap-3 p-5">
        <Breadcrumb separator={<ChevronRight className="size-3.5" />} size="sm">
          <Breadcrumb.Item href="#home" startContent={<Home className="size-3.5" />}>
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item href="#projects">Projects</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>IdeasUI v2</Breadcrumb.Item>
        </Breadcrumb>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <Text className="text-content-primary text-lg font-semibold">IdeasUI v2</Text>
              <Chip color="success" size="sm" variant="soft">
                Active
              </Chip>
            </div>
            <Text className="text-content-secondary text-sm">
              Component library monorepo, theme tokens, and documentation site.
            </Text>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline">
              Settings
            </Button>
            <Button size="sm" variant="solid">
              <Plus className="size-4" />
              New package
            </Button>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}
