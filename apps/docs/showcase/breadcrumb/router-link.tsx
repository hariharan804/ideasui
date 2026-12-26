'use client';

import type { LinkRenderProps } from '@ideasui/react';
import type { JSX, ReactElement } from 'react';

import { useState } from 'react';
import { Breadcrumb, Text } from '@ideasui/react';

function createRouterLink(onNavigate: (href: string) => void) {
  return function CustomRouterLink({ children, href, ...props }: LinkRenderProps): ReactElement {
    return (
      <a
        {...props}
        href={href}
        onClick={(event) => {
          event.preventDefault();
          onNavigate(href);
        }}
      >
        {children}
      </a>
    );
  };
}

export function RouterLink(): JSX.Element {
  const [lastRoute, setLastRoute] = useState<string>('/docs/components/breadcrumb');
  const renderLink = createRouterLink(setLastRoute);

  return (
    <div className="flex flex-col gap-3">
      <Breadcrumb>
        <Breadcrumb.Item as={renderLink} href="/">
          Home
        </Breadcrumb.Item>
        <Breadcrumb.Item as={renderLink} href="/docs">
          Docs
        </Breadcrumb.Item>
        <Breadcrumb.Item as={renderLink} href="/docs/components">
          Components
        </Breadcrumb.Item>
        <Breadcrumb.Item isCurrent>Breadcrumb</Breadcrumb.Item>
      </Breadcrumb>

      <Text className="text-content-muted text-xs">
        Last navigated route: <code className="text-content-primary font-mono">{lastRoute}</code>
      </Text>
    </div>
  );
}
