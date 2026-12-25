'use client';

import {
  Button,
  Card,
  CardBody,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@ideasui/react';

export function Default() {
  return (
    <Card className="max-w-sm">
      <CardHeader hasDivider>
        <CardTitle>IdeasUI Card</CardTitle>
      </CardHeader>
      <CardBody>
        <CardDescription>
          A compound, theme-aware surface container supporting static, hoverable, pressable, and
          linkable modes.
        </CardDescription>
      </CardBody>
      <CardFooter hasDivider justify="end">
        <Button color="neutral" size="sm" variant="ghost">
          Cancel
        </Button>
        <Button color="primary" size="sm" variant="solid">
          Continue
        </Button>
      </CardFooter>
    </Card>
  );
}
