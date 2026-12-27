'use client';

import { Button, toast } from '@ideasui/react';

export function Default() {
  return (
    <Button
      onPress={() =>
        toast('Event has been created', {
          description: 'Monday, January 3rd at 6:00 PM',
        })
      }
    >
      Give me a toast
    </Button>
  );
}
