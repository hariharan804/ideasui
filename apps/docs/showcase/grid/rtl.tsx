'use client';

import type { JSX } from 'react';

import { Box, Grid } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-md" dir="rtl">
      <Grid cols={3} gap="3">
        <Box className="text-center" p="3" radius="md" surface="muted">
          ١
        </Box>
        <Box className="text-center" p="3" radius="md" surface="muted">
          ٢
        </Box>
        <Box className="text-center" p="3" radius="md" surface="muted">
          ٣
        </Box>
      </Grid>
    </div>
  );
}
