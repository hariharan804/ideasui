'use client';

import { Box, Text } from '@ideasui/react';

export function SemanticHtml() {
  return (
    <Box border className="flex w-full max-w-xl flex-col gap-3 p-4" radius="xl" surface="subtle">
      <Box border as="header" className="px-4 py-3" radius="lg" surface="raised">
        <Text size="xs" weight="semibold">
          &lt;header&gt; — Top Landmark
        </Text>
      </Box>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-[160px_1fr]">
        <Box border as="nav" className="px-4 py-3" radius="lg" surface="muted">
          <Text size="xs" weight="semibold">
            &lt;nav&gt;
          </Text>
          <Text className="mt-1" color="muted" size="xs">
            Navigation landmark
          </Text>
        </Box>

        <Box border as="main" className="p-4" radius="lg" surface="raised">
          <Box as="article">
            <Text size="sm" weight="semibold">
              &lt;main&gt; › &lt;article&gt;
            </Text>
            <Text className="mt-1" color="muted" size="xs">
              Render semantic HTML elements directly with the polymorphic as prop—no extra wrapper
              divs required.
            </Text>
          </Box>
        </Box>
      </div>

      <Box border as="footer" className="px-4 py-2.5 text-center" radius="lg" surface="muted">
        <Text color="muted" size="xs">
          &lt;footer&gt; — Footer Landmark
        </Text>
      </Box>
    </Box>
  );
}
