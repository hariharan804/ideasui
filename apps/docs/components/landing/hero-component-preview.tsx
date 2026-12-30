'use client';

import type { CSSProperties, SyntheticEvent } from 'react';
import type { AvatarColor, TableColumnDef, TableRowData } from '@ideasui/react';

import { useMemo, useRef, useState } from 'react';
import { Avatar, Button, Chip, InputField, Select, Table, toast } from '@ideasui/react';
import { useTheme } from '@ideasui/theme';
import { Mail, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { cn } from '@ideasui/utils';

type DemoColorId = 'indigo' | 'ocean' | 'emerald' | 'rose' | 'graphite';
type DemoRadiusId = 'sharp' | 'soft' | 'rounded' | 'pill';
type DemoMode = 'light' | 'dark';
type MemberRole = 'Admin' | 'Editor' | 'Viewer';

interface ColorOption {
  readonly id: DemoColorId;
  readonly label: string;
  readonly light: {
    readonly primary: string;
    readonly onPrimary: string;
    readonly subtle: string;
    readonly onSubtle: string;
  };
  readonly dark: {
    readonly primary: string;
    readonly onPrimary: string;
    readonly subtle: string;
    readonly onSubtle: string;
  };
}

interface TeamMemberRow extends TableRowData {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: MemberRole;
  readonly status: 'Active' | 'Invited';
  readonly avatarColor: AvatarColor;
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
    },
    dark: {
      primary: '0.68 0.19 275.9',
      onPrimary: '0.13 0.03 275.9',
      subtle: '0.21 0.055 275.9',
      onSubtle: '0.9 0.055 275.9',
    },
  },
  {
    id: 'ocean',
    label: 'Ocean',
    light: {
      primary: '0.5 0.175 245',
      onPrimary: '1 0 0',
      subtle: '0.96 0.024 245',
      onSubtle: '0.32 0.12 245',
    },
    dark: {
      primary: '0.7 0.16 242',
      onPrimary: '0.13 0.03 245',
      subtle: '0.21 0.05 245',
      onSubtle: '0.9 0.05 245',
    },
  },
  {
    id: 'emerald',
    label: 'Emerald',
    light: {
      primary: '0.49 0.145 166',
      onPrimary: '1 0 0',
      subtle: '0.96 0.024 166',
      onSubtle: '0.3 0.095 166',
    },
    dark: {
      primary: '0.72 0.145 166',
      onPrimary: '0.13 0.03 166',
      subtle: '0.21 0.045 166',
      onSubtle: '0.9 0.05 166',
    },
  },
  {
    id: 'rose',
    label: 'Rose',
    light: {
      primary: '0.51 0.195 4',
      onPrimary: '1 0 0',
      subtle: '0.962 0.022 4',
      onSubtle: '0.34 0.14 4',
    },
    dark: {
      primary: '0.7 0.18 6',
      onPrimary: '0.14 0.035 6',
      subtle: '0.22 0.05 6',
      onSubtle: '0.91 0.05 6',
    },
  },
  {
    id: 'graphite',
    label: 'Graphite',
    light: {
      primary: '0.24 0.018 265',
      onPrimary: '1 0 0',
      subtle: '0.955 0.008 265',
      onSubtle: '0.2 0.015 265',
    },
    dark: {
      primary: '0.9 0.01 265',
      onPrimary: '0.14 0.018 265',
      subtle: '0.24 0.015 265',
      onSubtle: '0.92 0.01 265',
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

const AVATAR_CYCLE: readonly AvatarColor[] = ['danger', 'primary', 'success', 'warning'];

const AVATAR_TEXT_CLASS: Record<AvatarColor, string> = {
  primary: 'text-[13px] text-on-primary-subtle',
  neutral: 'text-[13px] text-on-neutral-subtle',
  success: 'text-[13px] text-on-success-subtle',
  warning: 'text-[13px] text-on-warning-subtle',
  danger: 'text-[13px] text-on-danger-subtle',
};

const INITIAL_MEMBERS: readonly TeamMemberRow[] = [
  {
    id: 'm1',
    name: 'Hariharan',
    email: 'hariharan@ideas2logic.com',
    role: 'Admin',
    status: 'Active',
    avatarColor: 'primary',
  },
  {
    id: 'm2',
    name: 'Lavanya',
    email: 'lavanya@ideas2logic.com',
    role: 'Editor',
    status: 'Active',
    avatarColor: 'success',
  },
  {
    id: 'm3',
    name: 'Yuvaraj',
    email: 'yuvaraj@ideas2logic.com',
    role: 'Viewer',
    status: 'Invited',
    avatarColor: 'warning',
  },
];

function isValidEmail(email: string): boolean {
  if (email.length > 254 || /\s/.test(email)) {
    return false;
  }

  const parts = email.split('@');

  if (parts.length !== 2) {
    return false;
  }

  const [local, domain] = parts;

  if (!local || !domain || domain.startsWith('.') || domain.endsWith('.')) {
    return false;
  }

  const labels = domain.split('.');

  return (
    labels.length >= 2 && labels.every((label) => label.length > 0) && labels.at(-1)!.length >= 2
  );
}

function deriveNameFromEmail(email: string): string {
  const local = email.split('@')[0] ?? 'Teammate';

  return local
    .split(/[+._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function buildPreviewStyle(
  colorOption: ColorOption | null,
  mode: DemoMode,
  radiusValue: string,
): CSSProperties {
  if (!colorOption) {
    return { '--ideasui-radius': radiusValue } as CSSProperties;
  }

  const palette = mode === 'dark' ? colorOption.dark : colorOption.light;

  return {
    '--ideasui-color-primary': palette.primary,
    '--ideasui-color-on-primary': palette.onPrimary,
    '--ideasui-color-primary-subtle': palette.subtle,
    '--ideasui-color-on-primary-subtle': palette.onSubtle,
    '--ideasui-color-border-focus': palette.primary,
    '--ideasui-radius': radiusValue,
  } as CSSProperties;
}

function StatusBadge({ status }: Readonly<{ status: TeamMemberRow['status'] }>) {
  return (
    <Chip
      classNames={{
        label:
          status === 'Active'
            ? 'text-[13px] text-on-success-subtle'
            : 'text-[13px] text-on-warning-subtle',
      }}
      color={status === 'Active' ? 'success' : 'warning'}
      size="sm"
      variant="soft"
    >
      {status}
    </Chip>
  );
}

function InviteForm({
  onInvite,
}: Readonly<{ onInvite: (email: string, role: MemberRole) => void }>) {
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteRole, setInviteRole] = useState<MemberRole>('Editor');
  const [emailError, setEmailError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = inviteEmail.trim();

    if (!trimmed) {
      setEmailError('Enter an email address, like teammate@example.com.');
      inputRef.current?.focus();

      return;
    }

    if (!isValidEmail(trimmed)) {
      setEmailError('That does not look like a valid email. Try name@example.com.');
      inputRef.current?.focus();

      return;
    }

    setEmailError(null);
    onInvite(trimmed, inviteRole);
    setInviteEmail('');
  }

  return (
    <form
      noValidate
      className="mb-4 grid grid-cols-12 items-start gap-2.5 max-sm:grid-cols-1"
      onSubmit={handleSubmit}
    >
      <div className="col-span-6 max-sm:col-span-1">
        <InputField
          classNames={{ errorMessage: 'text-[13px] mt-1' }}
          errorMessage={emailError ?? undefined}
          inputRef={inputRef}
          isInvalid={emailError !== null}
          placeholder="teammate@example.com"
          size="sm"
          slotProps={{ input: { 'aria-label': 'Invite email address', autoComplete: 'off' } }}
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
        <Button fullWidth color="primary" elevation="none" size="sm" type="submit" variant="solid">
          Invite
        </Button>
      </div>
    </form>
  );
}

function MemberRowIdentity({ member, isNew }: Readonly<{ member: TeamMemberRow; isNew: boolean }>) {
  return (
    <div
      className={cn(
        '-mx-1.5 flex min-w-0 items-center gap-2.5 rounded-lg px-1.5 py-0.5',
        isNew && 'bg-primary-subtle/60',
      )}
      data-new-row={isNew ? 'true' : undefined}
    >
      <Avatar
        className="shrink-0"
        classNames={{ fallback: AVATAR_TEXT_CLASS[member.avatarColor] }}
        color={member.avatarColor}
        name={member.name}
        size="sm"
        variant="soft"
      />
      <div className="min-w-0">
        <div className="text-content-primary truncate text-[13px] font-medium">{member.name}</div>
        <div className="text-content-secondary truncate text-[13px]">{member.email}</div>
      </div>
    </div>
  );
}

interface TeamDemoCardProps {
  readonly members: readonly TeamMemberRow[];
  readonly newRowId: string | null;
  readonly modeOverride: DemoMode | null;
  readonly previewStyle: CSSProperties;
  readonly onInvite: (email: string, role: MemberRole) => void;
  readonly onRemove: (member: TeamMemberRow) => void;
}

function TeamDemoCard({
  members,
  newRowId,
  modeOverride,
  previewStyle,
  onInvite,
  onRemove,
}: Readonly<TeamDemoCardProps>) {
  const columns: readonly TableColumnDef<TeamMemberRow>[] = useMemo(
    () => [
      {
        key: 'name',
        label: 'Member',
        render: (row) => <MemberRowIdentity isNew={row.id === newRowId} member={row} />,
      },
      {
        key: 'role',
        label: 'Role',
        render: (row) => <span className="text-content-secondary text-[13px]">{row.role}</span>,
      },
      {
        key: 'status',
        label: 'Status',
        render: (row) => (
          <div className="flex items-center justify-between gap-2">
            <StatusBadge status={row.status} />
            {row.status === 'Invited' ? (
              <button
                aria-label={`Remove invite for ${row.name}`}
                className="text-content-tertiary hover:bg-surface-subtle hover:text-content-primary focus-visible:outline-border-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1"
                title="Remove invite"
                type="button"
                onClick={() => onRemove(row)}
              >
                <X aria-hidden="true" className="size-3.5" />
              </button>
            ) : null}
          </div>
        ),
      },
    ],
    [newRowId, onRemove],
  );

  return (
    <div
      className={cn(
        'team-preview-surface bg-background border-border-base/60 text-content-primary rounded-2xl border p-6 shadow-[0_12px_32px_-16px_oklch(var(--ideasui-color-content-primary)/0.1)] max-sm:rounded-xl max-sm:p-4',
        modeOverride,
      )}
      data-theme={modeOverride ?? undefined}
      style={previewStyle}
    >
      <div className="border-border-base mb-4 flex flex-wrap items-center justify-between gap-3 border-b pb-3.5">
        <div className="min-w-0">
          <h2 className="text-content-primary text-base font-semibold tracking-tight">
            Your design team
          </h2>
          <p className="text-content-secondary mt-0.5 text-[13px]">
            Try inviting someone below. This is a demo, so nothing is sent.
          </p>
        </div>

        <Avatar.Group
          classNames={{
            overflow: 'bg-surface-muted text-content-primary ring-2 ring-surface text-[13px]',
          }}
          label={`${members.length} team members`}
          max={4}
          size="md"
          spacing="-0.4rem"
        >
          {members.map((member) => (
            <Avatar
              key={member.id}
              className="ring-surface ring-2"
              classNames={{ fallback: AVATAR_TEXT_CLASS[member.avatarColor] }}
              color={member.avatarColor}
              name={member.name}
              size="md"
              variant="soft"
            />
          ))}
        </Avatar.Group>
      </div>

      <InviteForm onInvite={onInvite} />

      {/* Desktop semantic table */}
      <div className="max-sm:hidden">
        <Table
          aria-label="Design team members"
          classNames={{
            wrapper: 'border border-border-base',
            table: 'border-separate border-spacing-0',
            header: 'bg-surface-subtle',
            body: 'bg-surface divide-y-0',
            row: 'group',
            head: 'border-b border-border-base text-[13px] font-semibold text-content-secondary',
            cell: 'border-b border-border-base text-[13px] group-last:border-b-0',
          }}
          columns={columns}
          radius="md"
          rows={[...members]}
          size="sm"
          variant="default"
        />
      </div>

      {/* Mobile simple list */}
      <ul
        aria-label="Design team members"
        className="border-border-base divide-border-base hidden divide-y rounded-xl border max-sm:block"
      >
        {members.map((member) => {
          const isNew = member.id === newRowId;

          return (
            <li
              key={member.id}
              className={cn('flex flex-col gap-2 px-3.5 py-3', isNew && 'bg-primary-subtle/60')}
              data-new-row={isNew ? 'true' : undefined}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <Avatar
                  className="shrink-0"
                  classNames={{ fallback: AVATAR_TEXT_CLASS[member.avatarColor] }}
                  color={member.avatarColor}
                  name={member.name}
                  size="sm"
                  variant="soft"
                />
                <div className="min-w-0">
                  <div className="text-content-primary truncate text-[13px] font-medium">
                    {member.name}
                  </div>
                  <div className="text-content-secondary truncate text-[13px]">{member.email}</div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 ps-[42px]">
                <span className="text-content-secondary text-[13px]">{member.role}</span>
                <div className="flex items-center gap-1.5">
                  <StatusBadge status={member.status} />
                  {member.status === 'Invited' ? (
                    <button
                      aria-label={`Remove invite for ${member.name}`}
                      className="text-content-tertiary hover:bg-surface-subtle hover:text-content-primary focus-visible:outline-border-focus inline-flex size-7 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-1"
                      type="button"
                      onClick={() => onRemove(member)}
                    >
                      <X aria-hidden="true" className="size-3.5" />
                    </button>
                  ) : null}
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

interface ThemeControlsProps {
  readonly colorId: DemoColorId;
  readonly radiusId: DemoRadiusId;
  readonly mode: DemoMode;
  readonly isModified: boolean;
  readonly onColorChange: (next: DemoColorId) => void;
  readonly onRadiusChange: (next: DemoRadiusId) => void;
  readonly onModeChange: (next: DemoMode) => void;
  readonly onReset: () => void;
}

function ThemeControlsBar({
  colorId,
  radiusId,
  mode,
  isModified,
  onColorChange,
  onRadiusChange,
  onModeChange,
  onReset,
}: Readonly<ThemeControlsProps>) {
  return (
    <div
      aria-label="Restyle preview controls"
      className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-3 px-2.5 pt-1 pb-1.5 max-md:flex-col max-md:items-start max-sm:px-1.5"
    >
      {/* Accent colour */}
      <fieldset className="flex items-center gap-2.5 pe-1">
        <legend className="sr-only">Accent colour</legend>
        <span aria-hidden="true" className="text-content-secondary text-[13px] font-medium">
          Accent
        </span>
        <div className="inline-flex items-center gap-1.5 ps-0.5">
          {COLOR_OPTIONS.map((option) => {
            const selected = colorId === option.id;

            return (
              <label
                key={option.id}
                className={cn(
                  'has-[:focus-visible]:outline-border-focus relative flex size-6 cursor-pointer items-center justify-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2',
                  selected &&
                    'ring-content-primary ring-offset-surface-subtle ring-2 ring-offset-2',
                )}
                title={option.label}
              >
                <input
                  aria-label={option.label}
                  checked={selected}
                  className="sr-only"
                  name="demo-accent-color"
                  type="radio"
                  value={option.id}
                  onChange={() => onColorChange(option.id)}
                />
                <span
                  aria-hidden="true"
                  className="size-full rounded-full"
                  style={{
                    backgroundColor: `oklch(${mode === 'dark' ? option.dark.primary : option.light.primary})`,
                  }}
                />
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Corner radius */}
      <fieldset className="flex items-center gap-2">
        <legend className="sr-only">Corner radius</legend>
        <span aria-hidden="true" className="text-content-secondary text-[13px] font-medium">
          Radius
        </span>
        <div className="bg-background border-border-base/70 inline-flex flex-wrap rounded-full border p-0.5">
          {RADIUS_OPTIONS.map((option) => {
            const selected = radiusId === option.id;

            return (
              <label
                key={option.id}
                className={cn(
                  'has-[:focus-visible]:outline-border-focus cursor-pointer rounded-full px-2.5 py-1 text-[13px] font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-1px] max-sm:min-h-8 max-sm:py-1.5',
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'text-content-secondary hover:text-content-primary',
                )}
              >
                <input
                  checked={selected}
                  className="sr-only"
                  name="demo-corner-radius"
                  type="radio"
                  value={option.id}
                  onChange={() => onRadiusChange(option.id)}
                />
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {/* Light / Dark */}
      <fieldset className="flex items-center gap-2">
        <legend className="sr-only">Light or dark preview</legend>
        <span aria-hidden="true" className="text-content-secondary text-[13px] font-medium">
          Theme
        </span>
        <div className="bg-background border-border-base/70 inline-flex rounded-full border p-0.5">
          {(
            [
              { id: 'light', label: 'Light', icon: Sun },
              { id: 'dark', label: 'Dark', icon: Moon },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const selected = mode === id;

            return (
              <label
                key={id}
                className={cn(
                  'has-[:focus-visible]:outline-border-focus inline-flex cursor-pointer items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[-1px] max-sm:min-h-8 max-sm:py-1.5',
                  selected
                    ? 'bg-primary text-on-primary'
                    : 'text-content-secondary hover:text-content-primary',
                )}
              >
                <input
                  checked={selected}
                  className="sr-only"
                  name="demo-theme-mode"
                  type="radio"
                  value={id}
                  onChange={() => onModeChange(id)}
                />
                <Icon aria-hidden="true" className="size-3.5" />
                {label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <button
        aria-hidden={!isModified}
        className={cn(
          'text-content-secondary hover:text-content-primary focus-visible:outline-border-focus ms-auto inline-flex min-h-8 shrink-0 cursor-pointer items-center gap-1 rounded-full px-2 text-[13px] font-medium whitespace-nowrap transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 max-lg:ms-0',
          !isModified && 'pointer-events-none invisible max-lg:hidden',
        )}
        tabIndex={isModified ? 0 : -1}
        type="button"
        onClick={onReset}
      >
        <RotateCcw aria-hidden="true" className="size-3.5" />
        Reset
      </button>
    </div>
  );
}

/** Interactive design team demo with live accent, radius, and light/dark controls. */
export function HeroComponentPreview() {
  const { resolved: pageTheme } = useTheme();
  const [members, setMembers] = useState<readonly TeamMemberRow[]>(INITIAL_MEMBERS);
  const [newRowId, setNewRowId] = useState<string | null>(null);
  const [colorOverride, setColorOverride] = useState<DemoColorId | null>(null);
  const [radiusId, setRadiusId] = useState<DemoRadiusId>('soft');
  const [modeOverride, setModeOverride] = useState<DemoMode | null>(null);
  const inviteCountRef = useRef(0);

  const pageMode: DemoMode = pageTheme === 'dark' ? 'dark' : 'light';
  const mode: DemoMode = modeOverride ?? pageMode;

  const activeColorOption = colorOverride
    ? (COLOR_OPTIONS.find((item) => item.id === colorOverride) ?? null)
    : null;
  const activeRadius = RADIUS_OPTIONS.find((item) => item.id === radiusId) ?? RADIUS_OPTIONS[1];
  const previewStyle = useMemo(
    () => buildPreviewStyle(activeColorOption, mode, activeRadius.value),
    [activeColorOption, mode, activeRadius.value],
  );
  const isModified = colorOverride !== null || radiusId !== 'soft' || modeOverride !== null;

  function handleInvite(email: string, role: MemberRole) {
    const name = deriveNameFromEmail(email);
    const nextIndex = inviteCountRef.current;

    inviteCountRef.current += 1;
    const id = `m-invite-${Date.now()}-${nextIndex}`;
    const newMember: TeamMemberRow = {
      id,
      name,
      email,
      role,
      status: 'Invited',
      avatarColor: AVATAR_CYCLE[nextIndex % AVATAR_CYCLE.length],
    };

    setMembers((prev) => [newMember, ...prev.slice(0, 4)]);
    setNewRowId(id);
    globalThis.setTimeout(() => {
      setNewRowId((current) => (current === id ? null : current));
    }, 1800);
    toast.success(`Invite ready for ${name}`, {
      description: 'Demo only — nothing was sent.',
    });
  }

  function handleRemove(member: TeamMemberRow) {
    setMembers((prev) => prev.filter((item) => item.id !== member.id));
    toast.info(`Removed invite for ${member.name}`, {
      description: 'Demo only — nothing was sent.',
    });
  }

  function handleReset() {
    setColorOverride(null);
    setRadiusId('soft');
    setModeOverride(null);
  }

  return (
    <div className="bg-surface-subtle/85 border-border-base/60 w-full min-w-0 rounded-3xl border p-3 text-start max-sm:rounded-2xl max-sm:p-2.5">
      <TeamDemoCard
        members={members}
        modeOverride={modeOverride}
        newRowId={newRowId}
        previewStyle={previewStyle}
        onInvite={handleInvite}
        onRemove={handleRemove}
      />

      <ThemeControlsBar
        colorId={colorOverride ?? 'indigo'}
        isModified={isModified}
        mode={mode}
        radiusId={radiusId}
        onColorChange={setColorOverride}
        onModeChange={setModeOverride}
        onRadiusChange={setRadiusId}
        onReset={handleReset}
      />
    </div>
  );
}
