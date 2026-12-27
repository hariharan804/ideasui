'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { useState } from 'react';
import { Avatar, Button, Chip, Table, Tooltip } from '@ideasui/react';
import { Check, Copy, ExternalLink, RotateCcw, Trash2 } from 'lucide-react';

interface DeploymentRow extends TableRowData {
  readonly id: string;
  readonly deployId: string;
  readonly service: string;
  readonly branch: string;
  readonly authorName: string;
  readonly authorInitials: string;
  readonly status: 'Live' | 'Building' | 'Failed';
}

const STATUS_COLOR = {
  Live: 'success',
  Building: 'warning',
  Failed: 'danger',
} as const;

const DEPLOYMENTS: readonly DeploymentRow[] = [
  {
    id: 'dep-1',
    deployId: 'dpl_9f4a21c',
    service: 'web-storefront',
    branch: 'main',
    authorName: 'Ramya',
    authorInitials: 'RA',
    status: 'Live',
  },
  {
    id: 'dep-2',
    deployId: 'dpl_3b8c74e',
    service: 'billing-api',
    branch: 'feat/invoices',
    authorName: 'Maha',
    authorInitials: 'MA',
    status: 'Building',
  },
  {
    id: 'dep-3',
    deployId: 'dpl_6e1d90a',
    service: 'auth-service',
    branch: 'release/v2.4',
    authorName: 'Darsani',
    authorInitials: 'DA',
    status: 'Live',
  },
  {
    id: 'dep-4',
    deployId: 'dpl_2a7f55b',
    service: 'search-indexer',
    branch: 'fix/retry-queue',
    authorName: 'Mahitha',
    authorInitials: 'MH',
    status: 'Failed',
  },
  {
    id: 'dep-5',
    deployId: 'dpl_8c3e12d',
    service: 'docs-portal',
    branch: 'main',
    authorName: 'Anbu',
    authorInitials: 'AN',
    status: 'Live',
  },
];

export function CustomCells(): JSX.Element {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (deployId: string): void => {
    void navigator.clipboard?.writeText(deployId);
    setCopiedId(deployId);
    globalThis.setTimeout(() => setCopiedId((prev) => (prev === deployId ? null : prev)), 1500);
  };

  const columns: readonly TableColumnDef<DeploymentRow>[] = [
    {
      key: 'deployId',
      label: 'Deployment',
      width: '140px',
      render: (row) => (
        <div className="flex items-center gap-1">
          <span className="font-mono text-xs font-medium">{row.deployId}</span>
          <Tooltip content={copiedId === row.deployId ? 'Copied!' : 'Copy ID'}>
            <Button
              aria-label={`Copy ${row.deployId}`}
              className="size-6 rounded-md p-0"
              size="sm"
              variant="ghost"
              onPress={() => handleCopy(row.deployId)}
            >
              {copiedId === row.deployId ? (
                <Check className="text-success size-3.5" />
              ) : (
                <Copy className="text-content-muted size-3.5" />
              )}
            </Button>
          </Tooltip>
        </div>
      ),
    },
    {
      key: 'service',
      label: 'Service',
      allowsSorting: true,
      minWidth: '150px',
      render: (row) => (
        <div className="flex flex-col">
          <span className="text-content-primary text-sm leading-tight font-medium">
            {row.service}
          </span>
          <span className="text-content-muted font-mono text-xs">{row.branch}</span>
        </div>
      ),
    },
    {
      key: 'authorName',
      label: 'Author',
      minWidth: '125px',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Avatar fallback={row.authorInitials} size="sm" />
          <span className="text-content-primary text-sm">{row.authorName}</span>
        </div>
      ),
    },
    {
      key: 'status',
      label: 'Status',
      width: '100px',
      render: (row) => (
        <Chip color={STATUS_COLOR[row.status]} size="sm" variant="soft">
          {row.status}
        </Chip>
      ),
    },
    {
      key: 'actions',
      label: '',
      align: 'end',
      width: '112px',
      render: (row) => (
        <div className="flex items-center justify-end gap-1">
          <Tooltip content="Open deployment">
            <Button
              aria-label={`Open ${row.service}`}
              className="size-7 rounded-full p-0"
              size="sm"
              variant="soft"
            >
              <ExternalLink className="size-3.5" />
            </Button>
          </Tooltip>
          <Tooltip content="Redeploy">
            <Button
              aria-label={`Redeploy ${row.service}`}
              className="size-7 rounded-full p-0"
              size="sm"
              variant="soft"
            >
              <RotateCcw className="size-3.5" />
            </Button>
          </Tooltip>
          <Tooltip content="Delete">
            <Button
              aria-label={`Delete ${row.service}`}
              className="text-danger size-7 rounded-full p-0"
              size="sm"
              variant="soft"
            >
              <Trash2 className="size-3.5" />
            </Button>
          </Tooltip>
        </div>
      ),
    },
  ];

  return (
    <Table
      isHoverable
      columns={columns}
      rows={DEPLOYMENTS}
      selectionMode="multiple"
      size="sm"
      variant="inset"
    />
  );
}
