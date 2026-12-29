'use client';

import type { CSSProperties, SyntheticEvent } from 'react';
import type { TableColumnDef, TableRowData, TableVariant } from '@ideasui/react';

import { useMemo, useState } from 'react';
import { motion, MotionConfig } from 'framer-motion';
import { Avatar, Button, Chip, InputField, Select, Switch, Table, toast } from '@ideasui/react';
import { Mail, Moon, RotateCcw, Sun } from 'lucide-react';
import { cn } from '@ideasui/utils';

const PILL_SPRING = { type: 'spring' as const, stiffness: 480, damping: 36, mass: 0.7 };

type DemoVariant = 'solid' | 'soft' | 'outline';
type DemoColorId = 'indigo' | 'teal' | 'forest' | 'rose' | 'amber';
type DemoRadiusId = 'sharp' | 'soft' | 'rounded' | 'pill';
type DemoMode = 'light' | 'dark';

interface ColorOption {
  readonly id: DemoColorId;
  readonly label: string;
  readonly light: {
    readonly primary: string;
    readonly onPrimary: string;
    readonly subtle: string;
    readonly onSubtle: string;
    readonly muted: string;
  };
  readonly dark: {
    readonly primary: string;
    readonly onPrimary: string;
    readonly subtle: string;
    readonly onSubtle: string;
    readonly muted: string;
  };
}

const COLOR_OPTIONS: readonly ColorOption[] = [
  {
    id: 'indigo',
    label: 'Indigo',
    light: {
      primary: '0.506 0.232 275.9',
      onPrimary: '1 0 0',
      subtle: '0.962 0.02 275.9',
      onSubtle: '0.36 0.19 275.9',
      muted: '0.91 0.045 275.9',
    },
    dark: {
      primary: '0.66 0.2 275.9',
      onPrimary: '0.13 0.03 275.9',
      subtle: '0.21 0.055 275.9',
      onSubtle: '0.9 0.055 275.9',
      muted: '0.29 0.075 275.9',
    },
  },
  {
    id: 'teal',
    label: 'Teal',
    light: {
      primary: '0.48 0.13 192',
      onPrimary: '1 0 0',
      subtle: '0.96 0.025 192',
      onSubtle: '0.3 0.1 192',
      muted: '0.91 0.045 192',
    },
    dark: {
      primary: '0.68 0.13 192',
      onPrimary: '0.13 0.03 192',
      subtle: '0.21 0.045 192',
      onSubtle: '0.9 0.05 192',
      muted: '0.29 0.065 192',
    },
  },
  {
    id: 'forest',
    label: 'Forest',
    light: {
      primary: '0.46 0.15 155',
      onPrimary: '1 0 0',
      subtle: '0.96 0.025 155',
      onSubtle: '0.28 0.09 155',
      muted: '0.91 0.045 155',
    },
    dark: {
      primary: '0.66 0.15 155',
      onPrimary: '0.13 0.03 155',
      subtle: '0.21 0.045 155',
      onSubtle: '0.89 0.055 155',
      muted: '0.29 0.065 155',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    light: {
      primary: '0.52 0.2 15',
      onPrimary: '1 0 0',
      subtle: '0.965 0.025 15',
      onSubtle: '0.34 0.15 15',
      muted: '0.915 0.05 15',
    },
    dark: {
      primary: '0.67 0.19 15',
      onPrimary: '0.14 0.035 15',
      subtle: '0.22 0.055 15',
      onSubtle: '0.91 0.05 15',
      muted: '0.3 0.075 15',
    },
  },
  {
    id: 'amber',
    label: 'Amber',
    light: {
      primary: '0.7 0.165 68',
      onPrimary: '0.16 0.04 68',
      subtle: '0.968 0.032 68',
      onSubtle: '0.33 0.12 68',
      muted: '0.92 0.06 68',
    },
    dark: {
      primary: '0.77 0.16 72',
      onPrimary: '0.15 0.04 72',
      subtle: '0.23 0.05 72',
      onSubtle: '0.92 0.065 72',
      muted: '0.3 0.07 72',
    },
  },
];

const RADIUS_OPTIONS: readonly {
  readonly id: DemoRadiusId;
  readonly label: string;
  readonly value: string;
}[] = [
  { id: 'sharp', label: 'Sharp', value: '0px' },
  { id: 'soft', label: 'Soft', value: '0.5rem' },
  { id: 'rounded', label: 'Rounded', value: '0.875rem' },
  { id: 'pill', label: 'Pill', value: '1.125rem' },
];

const ROLE_ITEMS = [
  { id: 'Viewer', label: 'Viewer' },
  { id: 'Editor', label: 'Editor' },
  { id: 'Admin', label: 'Admin' },
] as const;

type MemberRole = 'Viewer' | 'Editor' | 'Admin';

interface TeamMemberRow extends TableRowData {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly status: 'Active' | 'Invited';
}

const INITIAL_MEMBERS: readonly TeamMemberRow[] = [
  { id: 'm1', name: 'Asha Nair', email: 'asha@example.com', role: 'Admin', status: 'Active' },
  { id: 'm2', name: 'Devon Patel', email: 'devon@example.com', role: 'Editor', status: 'Active' },
  { id: 'm3', name: 'Mei Lin', email: 'mei@example.com', role: 'Viewer', status: 'Invited' },
];

const TABLE_VARIANT_MAP: Record<DemoVariant, TableVariant> = {
  solid: 'default',
  soft: 'soft',
  outline: 'bordered',
};

function deriveNameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Member';

  return local
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function buildPreviewStyle(
  colorOption: ColorOption,
  mode: DemoMode,
  radiusValue: string,
): CSSProperties {
  const palette = mode === 'dark' ? colorOption.dark : colorOption.light;

  return {
    '--ideasui-color-primary': palette.primary,
    '--ideasui-color-on-primary': palette.onPrimary,
    '--ideasui-color-primary-subtle': palette.subtle,
    '--ideasui-color-on-primary-subtle': palette.onSubtle,
    '--ideasui-color-primary-muted': palette.muted,
    '--ideasui-color-on-primary-muted': palette.onSubtle,
    '--ideasui-color-border-focus': palette.primary,
    '--ideasui-radius': radiusValue,
  } as CSSProperties;
}

interface TeamSettingsCardProps {
  readonly members: readonly TeamMemberRow[];
  readonly highlightedId: string | null;
  readonly variant: DemoVariant;
  readonly mode: DemoMode;
  readonly previewStyle: CSSProperties;
  readonly onInvite: (email: string, role: MemberRole) => void;
}

function TeamSettingsCard({
  members,
  highlightedId,
  variant,
  mode,
  previewStyle,
  onInvite,
}: Readonly<TeamSettingsCardProps>) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<MemberRole>('Editor');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [requireTwoStep, setRequireTwoStep] = useState(true);

  const columns: readonly TableColumnDef<TeamMemberRow>[] = useMemo(
    () => [
      {
        key: 'name',
        label: 'Member',
        render: (row) => (
          <div
            className={cn(
              'flex min-w-0 items-center gap-2.5 rounded-lg',
              row.id === highlightedId && 'bg-primary-subtle/70 -mx-1.5 px-1.5 py-0.5',
            )}
          >
            <Avatar
              className="shrink-0 text-[13px]"
              color="primary"
              name={row.name}
              size="sm"
              variant="soft"
            />
            <div className="min-w-0">
              <div className="text-content-primary truncate text-[13px] font-medium">
                {row.name}
              </div>
              <div className="text-content-tertiary truncate text-[13px]">{row.email}</div>
            </div>
          </div>
        ),
      },
      {
        key: 'role',
        label: 'Role',
        render: (row) => (
          <Chip
            classNames={{ label: 'text-[13px]' }}
            color={row.role === 'Admin' ? 'primary' : 'neutral'}
            size="sm"
            variant={variant}
          >
            {row.role}
          </Chip>
        ),
      },
      {
        key: 'status',
        label: 'Status',
        render: (row) => (
          <Chip
            classNames={{ label: 'text-[13px]' }}
            color={row.status === 'Active' ? 'success' : 'warning'}
            size="sm"
            variant="soft"
          >
            {row.status}
          </Chip>
        ),
      },
    ],
    [highlightedId, variant],
  );

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = inviteEmail.trim();

    if (!trimmed || !trimmed.includes('@') || !trimmed.includes('.')) {
      setEmailError('Enter a valid email address.');

      return;
    }
    setEmailError(null);
    onInvite(trimmed, inviteRole);
    setInviteEmail('');
  }

  return (
    <div
      className={cn(
        'team-preview-surface bg-surface border-border-base text-content-primary rounded-2xl border p-5 shadow-sm max-sm:p-4',
        mode === 'dark' ? 'dark' : 'light',
      )}
      data-theme={mode}
      style={previewStyle}
    >
      {/* Header */}
      <div className="border-border-base mb-5 flex flex-wrap items-start justify-between gap-3 border-b pb-4">
        <div>
          <h2 className="text-content-primary text-base font-semibold tracking-tight">
            Team settings
          </h2>
          <p className="text-content-secondary mt-0.5 text-[13px]">
            Invite people and manage workspace access.
          </p>
        </div>
        <Chip classNames={{ label: 'text-[13px]' }} color="neutral" size="sm" variant="soft">
          {members.length} members
        </Chip>
      </div>

      {/* Invite form */}
      <form
        className="mb-5 grid grid-cols-12 items-start gap-2.5 max-sm:grid-cols-1"
        onSubmit={handleSubmit}
      >
        <div className="col-span-6 max-sm:col-span-1">
          <InputField
            aria-label="Invite email address"
            classNames={{ errorMessage: 'text-[13px]' }}
            errorMessage={emailError ?? undefined}
            isInvalid={emailError !== null}
            placeholder="asha@example.com"
            size="sm"
            startContent={<Mail className="size-4" />}
            type="email"
            value={inviteEmail}
            onChange={(event) => {
              setInviteEmail(event.target.value);
              if (emailError) {
                setEmailError(null);
              }
            }}
          />
        </div>

        <div className="col-span-3 max-sm:col-span-1">
          <Select
            aria-label="Member role"
            classNames={{ value: 'text-[13px]' }}
            items={[...ROLE_ITEMS]}
            placeholder="Role"
            selectedKey={inviteRole}
            size="sm"
            onSelectionChange={(key) => {
              if (key === 'Viewer' || key === 'Editor' || key === 'Admin') {
                setInviteRole(key);
              }
            }}
          />
        </div>

        <div className="col-span-3 max-sm:col-span-1">
          <Button fullWidth color="primary" size="sm" type="submit" variant={variant}>
            Invite
          </Button>
        </div>
      </form>

      {/* Live member table */}
      <Table
        aria-label="Workspace team members"
        classNames={{
          head: 'text-[13px] font-semibold',
          cell: 'text-[13px]',
        }}
        columns={columns}
        radius="md"
        rows={[...members]}
        size="sm"
        variant={TABLE_VARIANT_MAP[variant]}
      />

      {/* Footer policy row + toast trigger */}
      <div className="border-border-base mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <Switch
          classNames={{ labelText: 'text-[13px]' }}
          isSelected={requireTwoStep}
          size="sm"
          onChange={(checked) => {
            setRequireTwoStep(checked);
            toast.info(
              checked ? 'Two-step sign-in enabled for workspace.' : 'Two-step sign-in paused.',
            );
          }}
        >
          Require two-step sign-in
        </Switch>

        <Button
          color="primary"
          size="sm"
          variant={variant === 'solid' ? 'soft' : variant}
          onPress={() => toast.success('Workspace settings saved.')}
        >
          Save changes
        </Button>
      </div>
    </div>
  );
}

interface ThemeControlsProps {
  readonly variant: DemoVariant;
  readonly colorId: DemoColorId;
  readonly radiusId: DemoRadiusId;
  readonly mode: DemoMode;
  readonly isModified: boolean;
  readonly onVariantChange: (next: DemoVariant) => void;
  readonly onColorChange: (next: DemoColorId) => void;
  readonly onRadiusChange: (next: DemoRadiusId) => void;
  readonly onModeChange: (next: DemoMode) => void;
  readonly onReset: () => void;
}

function ThemeControlsBar({
  variant,
  colorId,
  radiusId,
  mode,
  isModified,
  onVariantChange,
  onColorChange,
  onRadiusChange,
  onModeChange,
  onReset,
}: Readonly<ThemeControlsProps>) {
  return (
    <div
      aria-label="Live preview theme controls"
      className="bg-surface-subtle border-border-base mt-4 rounded-2xl border p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="text-content-primary text-[13px] font-semibold">
          Restyle this screen live
        </span>
        {isModified ? (
          <button
            className="text-content-secondary hover:text-content-primary inline-flex cursor-pointer items-center gap-1 text-[13px] font-medium transition-colors"
            type="button"
            onClick={onReset}
          >
            <RotateCcw className="size-3.5" />
            Reset
          </button>
        ) : null}
      </div>

      <div className="grid grid-cols-2 items-center gap-x-6 gap-y-3 max-md:grid-cols-1">
        {/* Variant */}
        <div className="flex items-center gap-2.5">
          <span className="text-content-secondary w-14 shrink-0 text-[13px] font-medium">
            Variant
          </span>
          <div
            aria-label="Component variant"
            className="bg-background border-border-base inline-flex rounded-lg border p-0.5"
            role="radiogroup"
          >
            {(['solid', 'soft', 'outline'] as const).map((option) => {
              const selected = variant === option;

              return (
                <button
                  key={option}
                  aria-checked={selected}
                  className={cn(
                    'relative cursor-pointer rounded-md px-2.5 py-1 text-[13px] font-medium capitalize transition-colors',
                    selected
                      ? 'text-on-primary'
                      : 'text-content-secondary hover:text-content-primary',
                  )}
                  role="radio"
                  type="button"
                  onClick={() => onVariantChange(option)}
                >
                  {selected ? (
                    <motion.span
                      aria-hidden="true"
                      className="bg-primary absolute inset-0 rounded-md"
                      layoutId="preview-variant-pill"
                      transition={PILL_SPRING}
                    />
                  ) : null}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Colour */}
        <div className="flex items-center gap-2.5">
          <span className="text-content-secondary w-14 shrink-0 text-[13px] font-medium">
            Colour
          </span>
          <div
            aria-label="Primary colour"
            className="inline-flex items-center gap-2"
            role="radiogroup"
          >
            {COLOR_OPTIONS.map((option) => {
              const selected = colorId === option.id;

              return (
                <button
                  key={option.id}
                  aria-checked={selected}
                  aria-label={option.label}
                  className="relative flex size-7 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2"
                  role="radio"
                  type="button"
                  onClick={() => onColorChange(option.id)}
                >
                  {selected ? (
                    <motion.span
                      aria-hidden="true"
                      className="border-content-primary absolute -inset-1 rounded-full border-2"
                      layoutId="preview-color-ring"
                      transition={PILL_SPRING}
                    />
                  ) : null}
                  <span
                    className={cn(
                      'size-full rounded-full transition-opacity',
                      selected ? 'opacity-100' : 'opacity-85 hover:opacity-100',
                    )}
                    style={{ backgroundColor: `oklch(${option.light.primary})` }}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Radius */}
        <div className="flex items-center gap-2.5">
          <span className="text-content-secondary w-14 shrink-0 text-[13px] font-medium">
            Radius
          </span>
          <div
            aria-label="Corner radius"
            className="bg-background border-border-base inline-flex flex-wrap rounded-lg border p-0.5"
            role="radiogroup"
          >
            {RADIUS_OPTIONS.map((option) => {
              const selected = radiusId === option.id;

              return (
                <button
                  key={option.id}
                  aria-checked={selected}
                  className={cn(
                    'relative cursor-pointer rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors',
                    selected
                      ? 'text-on-primary'
                      : 'text-content-secondary hover:text-content-primary',
                  )}
                  role="radio"
                  type="button"
                  onClick={() => onRadiusChange(option.id)}
                >
                  {selected ? (
                    <motion.span
                      aria-hidden="true"
                      className="bg-primary absolute inset-0 rounded-md"
                      layoutId="preview-radius-pill"
                      transition={PILL_SPRING}
                    />
                  ) : null}
                  <span className="relative z-10">{option.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mode */}
        <div className="flex items-center gap-2.5">
          <span className="text-content-secondary w-14 shrink-0 text-[13px] font-medium">Mode</span>
          <div
            aria-label="Preview colour mode"
            className="bg-background border-border-base inline-flex rounded-lg border p-0.5"
            role="radiogroup"
          >
            {(
              [
                { id: 'light', label: 'Light', icon: Sun },
                { id: 'dark', label: 'Dark', icon: Moon },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const selected = mode === id;

              return (
                <button
                  key={id}
                  aria-checked={selected}
                  className={cn(
                    'relative inline-flex cursor-pointer items-center gap-1 rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors',
                    selected
                      ? 'text-on-primary'
                      : 'text-content-secondary hover:text-content-primary',
                  )}
                  role="radio"
                  type="button"
                  onClick={() => onModeChange(id)}
                >
                  {selected ? (
                    <motion.span
                      aria-hidden="true"
                      className="bg-primary absolute inset-0 rounded-md"
                      layoutId="preview-mode-pill"
                      transition={PILL_SPRING}
                    />
                  ) : null}
                  <span className="relative z-10 inline-flex items-center gap-1">
                    <Icon className="size-3.5" />
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Realistic Team Settings screen built with real IdeasUI components and live scoped theme controls. */
export function HeroComponentPreview() {
  const [members, setMembers] = useState<readonly TeamMemberRow[]>(INITIAL_MEMBERS);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [variant, setVariant] = useState<DemoVariant>('solid');
  const [colorId, setColorId] = useState<DemoColorId>('indigo');
  const [radiusId, setRadiusId] = useState<DemoRadiusId>('soft');
  const [mode, setMode] = useState<DemoMode>('light');

  const activeColor = COLOR_OPTIONS.find((item) => item.id === colorId) ?? COLOR_OPTIONS[0];
  const activeRadius = RADIUS_OPTIONS.find((item) => item.id === radiusId) ?? RADIUS_OPTIONS[1];
  const previewStyle = useMemo(
    () => buildPreviewStyle(activeColor, mode, activeRadius.value),
    [activeColor, mode, activeRadius.value],
  );
  const isModified =
    variant !== 'solid' || colorId !== 'indigo' || radiusId !== 'soft' || mode !== 'light';

  function handleInvite(email: string, role: MemberRole) {
    const id = `m-${Date.now()}`;
    const newMember: TeamMemberRow = {
      id,
      name: deriveNameFromEmail(email),
      email,
      role,
      status: 'Invited',
    };

    setMembers((prev) => [newMember, ...prev.slice(0, 3)]);
    setHighlightedId(id);
    globalThis.setTimeout(() => {
      setHighlightedId((current) => (current === id ? null : current));
    }, 1600);
    toast.success(`Invitation sent to ${email}`, {
      description: `Added as ${role} in this preview.`,
    });
  }

  function handleReset() {
    setVariant('solid');
    setColorId('indigo');
    setRadiusId('soft');
    setMode('light');
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="w-full min-w-0 text-start">
        <TeamSettingsCard
          highlightedId={highlightedId}
          members={members}
          mode={mode}
          previewStyle={previewStyle}
          variant={variant}
          onInvite={handleInvite}
        />

        <ThemeControlsBar
          colorId={colorId}
          isModified={isModified}
          mode={mode}
          radiusId={radiusId}
          variant={variant}
          onColorChange={setColorId}
          onModeChange={setMode}
          onRadiusChange={setRadiusId}
          onReset={handleReset}
          onVariantChange={setVariant}
        />
      </div>
    </MotionConfig>
  );
}
