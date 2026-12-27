'use client';

import * as React from 'react';
import {
  Accordion,
  Avatar,
  Badge,
  Box,
  Breadcrumb,
  Button,
  Card,
  CardBody,
  CardDescription,
  CardTitle,
  Checkbox,
  Chip,
  Divider,
  Grid,
  GridItem,
  HStack,
  Image,
  InputField,
  Link,
  Radio,
  Select,
  Skeleton,
  Switch,
  Tabs,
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

    case 'avatar': {
      return (
        <div className="flex items-center gap-2">
          <Avatar initials="AB" size="sm" />
          <Avatar color="primary" initials="IU" size="md" />
          <Avatar color="success" initials="OK" size="sm" />
        </div>
      );
    }

    case 'divider': {
      return (
        <div className="flex w-full max-w-[180px] flex-col gap-3">
          <Divider />
          <Divider label="OR" />
        </div>
      );
    }

    case 'chip': {
      return (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Chip color="primary" size="sm" variant="soft">
            React
          </Chip>
          <Chip color="success" size="sm" variant="soft">
            WCAG AA
          </Chip>
        </div>
      );
    }

    case 'badge': {
      return (
        <div className="flex items-center justify-center gap-6">
          <Badge bordered badgeContent="5" color="primary" overlap="circular" size="sm">
            <Avatar initials="IU" size="md" />
          </Badge>
          <Badge bordered isDot color="success" overlap="circular" size="md">
            <Avatar initials="OK" size="md" />
          </Badge>
        </div>
      );
    }

    case 'tabs': {
      return (
        <Tabs className="w-full max-w-[196px]" defaultSelectedKey="a" size="sm" variant="solid">
          <Tabs.List aria-label="Tabs preview">
            <Tabs.Tab id="a">Overview</Tabs.Tab>
            <Tabs.Tab id="b">Settings</Tabs.Tab>
          </Tabs.List>
        </Tabs>
      );
    }

    case 'breadcrumb': {
      return (
        <Breadcrumb size="sm" variant="bordered">
          <Breadcrumb.Item href="#home">Home</Breadcrumb.Item>
          <Breadcrumb.Item href="#docs">Docs</Breadcrumb.Item>
          <Breadcrumb.Item isCurrent>UI</Breadcrumb.Item>
        </Breadcrumb>
      );
    }

    case 'accordion': {
      return (
        <Accordion
          className="w-full max-w-[196px]"
          defaultExpandedKeys={['1']}
          size="sm"
          variant="bordered"
        >
          <Accordion.Item id="1">
            <Accordion.Trigger className="px-3 py-2 text-xs">Overview</Accordion.Trigger>
            <Accordion.Content className="px-3 pb-2 text-[11px]">
              Accessible disclosure.
            </Accordion.Content>
          </Accordion.Item>
          <Accordion.Item id="2">
            <Accordion.Trigger className="px-3 py-2 text-xs">Tokens</Accordion.Trigger>
            <Accordion.Content className="px-3 pb-2 text-[11px]">OKLCH colors.</Accordion.Content>
          </Accordion.Item>
        </Accordion>
      );
    }

    case 'select': {
      return (
        <div className="w-full max-w-[180px]">
          <Select
            defaultSelectedKey="react"
            items={[
              { id: 'react', label: 'React' },
              { id: 'vue', label: 'Vue' },
            ]}
            label="Framework"
            size="sm"
          />
        </div>
      );
    }

    case 'modal': {
      return (
        <div className="border-border-base bg-surface-overlay flex w-full max-w-[180px] flex-col gap-2 rounded-xl border p-3 shadow-md">
          <div className="text-content-primary text-xs font-semibold">Confirm Action</div>
          <div className="text-content-muted text-[11px]">Are you sure you want to continue?</div>
          <div className="flex justify-end gap-1.5 pt-1">
            <Button size="xs" variant="ghost">
              Cancel
            </Button>
            <Button size="xs" variant="solid">
              OK
            </Button>
          </div>
        </div>
      );
    }

    case 'dropdown-menu': {
      return (
        <div className="border-border-base bg-surface-overlay flex w-full max-w-[168px] flex-col gap-0.5 rounded-xl border p-1.5 shadow-md">
          <div className="bg-surface-muted text-content-primary rounded-md px-2 py-1 text-[11px] font-medium">
            Edit item
          </div>
          <div className="text-content-secondary rounded-md px-2 py-1 text-[11px]">Duplicate</div>
          <div className="bg-border-base my-0.5 h-px" />
          <div className="text-danger rounded-md px-2 py-1 text-[11px]">Delete</div>
        </div>
      );
    }

    case 'tooltip': {
      return (
        <div className="flex flex-col items-center gap-1.5">
          <div className="bg-neutral text-on-neutral relative rounded-lg px-2.5 py-1 text-[11px] font-medium shadow-md">
            Copy link
          </div>
          <Button size="xs" variant="outline">
            Hover me
          </Button>
        </div>
      );
    }

    case 'popover': {
      return (
        <div className="flex flex-col items-center gap-1.5">
          <div className="border-border-base bg-surface-overlay flex w-full max-w-[164px] flex-col gap-1 rounded-xl border p-2.5 shadow-md">
            <div className="text-content-primary text-[11px] font-semibold">Filters</div>
            <div className="bg-surface-muted h-4 rounded-md" />
          </div>
          <Button size="xs" variant="outline">
            Open
          </Button>
        </div>
      );
    }

    case 'spinner': {
      return (
        <div className="flex items-center justify-center gap-4">
          <div className="border-primary/25 border-t-primary size-6 animate-spin rounded-full border-2" />
          <div className="flex items-center gap-1">
            <span className="bg-primary size-1.5 rounded-full opacity-40" />
            <span className="bg-primary size-1.5 rounded-full opacity-75" />
            <span className="bg-primary size-1.5 rounded-full" />
          </div>
        </div>
      );
    }

    case 'pagination': {
      return (
        <div className="flex items-center justify-center gap-1.5">
          <span className="bg-surface-muted/70 text-content-muted inline-flex size-6 items-center justify-center rounded-md text-[11px]">
            ‹
          </span>
          <span className="bg-surface-muted/70 text-content-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-medium">
            1
          </span>
          <span className="bg-primary text-on-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-semibold">
            2
          </span>
          <span className="bg-surface-muted/70 text-content-primary inline-flex size-6 items-center justify-center rounded-md text-[11px] font-medium">
            3
          </span>
          <span className="bg-surface-muted/70 text-content-muted inline-flex size-6 items-center justify-center rounded-md text-[11px]">
            ›
          </span>
        </div>
      );
    }

    case 'sidebar': {
      return (
        <div className="border-border-base bg-surface flex h-20 w-full max-w-[180px] overflow-hidden rounded-lg border shadow-xs">
          <div className="border-border-base bg-surface-subtle flex w-14 flex-col gap-1.5 border-r p-2">
            <div className="bg-primary-subtle h-2.5 w-full rounded" />
            <div className="bg-surface-muted h-2 w-4/5 rounded" />
            <div className="bg-surface-muted h-2 w-full rounded" />
            <div className="bg-surface-muted mt-auto h-2 w-3/4 rounded" />
          </div>
          <div className="flex flex-1 flex-col gap-1.5 p-2">
            <div className="bg-surface-muted h-2.5 w-2/3 rounded" />
            <div className="bg-surface-muted/60 h-2 w-full rounded" />
            <div className="bg-surface-muted/60 h-2 w-4/5 rounded" />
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
