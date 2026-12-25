'use client';

import * as React from 'react';
import {
  Box,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardTitle,
  Checkbox,
  Grid,
  GridItem,
  HStack,
  Image,
  InputField,
  Link,
  Radio,
  Skeleton,
  Switch,
  Text,
  Textarea,
} from '@ideasui/react';
import { Mail } from 'lucide-react';

interface ThumbnailPreviewProps {
  readonly name: string;
  readonly title: string;
  readonly DemoComponent?: React.ComponentType;
}

export function ComponentThumbnailPreview({
  name,
  title,
  DemoComponent,
}: Readonly<ThumbnailPreviewProps>) {
  switch (name) {
    case 'button': {
      return (
        <Button color="primary" size="md" variant="solid">
          Click me
        </Button>
      );
    }

    case 'button-group':
    case 'buttongroup': {
      return (
        <Button.Group color="primary" size="sm" variant="outline">
          <Button>One</Button>
          <Button>Two</Button>
          <Button>Three</Button>
        </Button.Group>
      );
    }

    case 'checkbox': {
      return (
        <div className="flex flex-col gap-2.5">
          <Checkbox defaultSelected size="sm">
            Accept terms
          </Checkbox>
          <Checkbox size="sm">Email updates</Checkbox>
        </div>
      );
    }

    case 'input-field':
    case 'inputfield': {
      return (
        <div className="w-full max-w-[210px]">
          <InputField
            label="Email"
            placeholder="you@example.com"
            size="sm"
            startContent={<Mail className="text-content-tertiary h-3.5 w-3.5" />}
          />
        </div>
      );
    }

    case 'radio': {
      return (
        <div className="flex flex-col gap-2">
          <Radio defaultSelected size="sm" value="opt1">
            Option 1
          </Radio>
          <Radio size="sm" value="opt2">
            Option 2
          </Radio>
        </div>
      );
    }

    case 'switch': {
      return (
        <div className="flex flex-col gap-2.5">
          <Switch defaultSelected size="sm">
            Notifications
          </Switch>
          <Switch size="sm">Airplane mode</Switch>
        </div>
      );
    }

    case 'textarea': {
      return (
        <div className="w-full max-w-[210px]">
          <Textarea
            label="Biography"
            minRows={2}
            placeholder="Tell us about yourself..."
            size="sm"
          />
        </div>
      );
    }

    case 'image': {
      return (
        <div className="border-border-subtle/80 bg-surface relative overflow-hidden rounded-xl border shadow-xs">
          <Image
            alt="IdeasUI Image preview"
            height={90}
            radius="md"
            src="/IdeasUI-og-image.png"
            style={{ width: 140, height: 84, objectFit: 'cover' }}
            width={140}
          />
        </div>
      );
    }

    case 'text': {
      return (
        <div className="flex flex-col items-center gap-1 text-center">
          <Text color="primary" size="lg" variant="h4" weight="bold">
            Typography
          </Text>
          <Text color="tertiary" size="xs" variant="body">
            Accessible & type-safe
          </Text>
        </div>
      );
    }

    case 'link': {
      return (
        <HStack gap="4" justify="center">
          <Link href="#underline" size="sm" variant="underline">
            Underline
          </Link>
          <Link isExternal showExternalIcon href="https://github.com" size="sm">
            External
          </Link>
        </HStack>
      );
    }

    case 'box': {
      return (
        <Box
          border
          className="w-full max-w-[180px] text-center"
          p="4"
          radius="xl"
          shadow="sm"
          surface="raised"
        >
          <Text size="sm" weight="medium">
            Box Container
          </Text>
          <Text color="muted" size="xs">
            Layout primitive
          </Text>
        </Box>
      );
    }

    case 'stack': {
      return (
        <HStack gap="2">
          {['A', 'B', 'C'].map((label) => (
            <Box
              key={label}
              border
              align="center"
              display="flex"
              h="10"
              justify="center"
              radius="lg"
              shadow="sm"
              surface="raised"
              w="12"
            >
              <Text size="sm" weight="medium">
                {label}
              </Text>
            </Box>
          ))}
        </HStack>
      );
    }

    case 'grid': {
      return (
        <Grid className="w-full max-w-[180px]" cols={3} gap="2">
          <GridItem
            border
            className="flex h-8 items-center justify-center"
            colSpan={2}
            radius="md"
            shadow="sm"
            surface="raised"
          >
            <Text size="xs" weight="medium">
              Span 2
            </Text>
          </GridItem>
          <GridItem
            border
            className="flex h-8 items-center justify-center"
            radius="md"
            shadow="sm"
            surface="raised"
          >
            <Text size="xs">1</Text>
          </GridItem>
          {['2', '3', '4'].map((item) => (
            <GridItem
              key={item}
              border
              className="flex h-8 items-center justify-center"
              radius="md"
              surface="subtle"
            >
              <Text size="xs">{item}</Text>
            </GridItem>
          ))}
        </Grid>
      );
    }

    case 'card': {
      return (
        <Card className="w-full max-w-[190px]" size="sm" variant="elevated">
          <CardBody>
            <CardTitle>IdeasUI Card</CardTitle>
            <CardDescription lineClamp={2}>
              Surface container with slots and elevation.
            </CardDescription>
          </CardBody>
        </Card>
      );
    }

    case 'skeleton': {
      return (
        <div className="border-border-base bg-surface flex w-full max-w-[190px] items-center gap-3 rounded-xl border p-3 shadow-sm">
          <Skeleton h="9" radius="full" w="9" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton h="3" radius="md" w="3/4" />
            <Skeleton h="2.5" radius="md" w="full" />
          </div>
        </div>
      );
    }

    default: {
      if (DemoComponent) {
        return (
          <div className="flex w-full max-w-[210px] items-center justify-center overflow-hidden [&_.w-80]:w-full [&_.w-80]:max-w-[210px]">
            <DemoComponent />
          </div>
        );
      }

      return <span className="text-content-tertiary font-mono text-xs font-semibold">{title}</span>;
    }
  }
}
