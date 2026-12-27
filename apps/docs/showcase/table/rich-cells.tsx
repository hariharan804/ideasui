'use client';

import type { JSX } from 'react';

import { Avatar, Button, Chip, Table } from '@ideasui/react';

const MEMBERS = [
  {
    id: '1',
    name: 'Hariharan',
    email: 'hari@ideasui.com',
    initials: 'HA',
    role: 'Design Lead',
    status: 'Active',
    color: 'success' as const,
  },
  {
    id: '2',
    name: 'Lavanya',
    email: 'lavanya@ideasui.com',
    initials: 'LA',
    role: 'Product Manager',
    status: 'Active',
    color: 'success' as const,
  },
  {
    id: '3',
    name: 'Yuva',
    email: 'yuva@ideasui.com',
    initials: 'YU',
    role: 'Staff Engineer',
    status: 'Invited',
    color: 'warning' as const,
  },
  {
    id: '4',
    name: 'Sunder',
    email: 'sunder@ideasui.com',
    initials: 'SU',
    role: 'Backend Engineer',
    status: 'Active',
    color: 'success' as const,
  },
  {
    id: '5',
    name: 'Berlin',
    email: 'berlin@ideasui.com',
    initials: 'BE',
    role: 'QA Lead',
    status: 'Active',
    color: 'success' as const,
  },
];

export function RichCells(): JSX.Element {
  return (
    <Table isHoverable variant="inset">
      <Table.Header>
        <Table.Row>
          <Table.Head>Member</Table.Head>
          <Table.Head>Role</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head align="end">Actions</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {MEMBERS.map((member) => (
          <Table.Row key={member.id}>
            <Table.Cell>
              <div className="flex items-center gap-2.5">
                <Avatar fallback={member.initials} size="sm" />
                <div className="flex flex-col">
                  <span className="text-content-primary text-sm font-medium">{member.name}</span>
                  <span className="text-content-muted text-xs">{member.email}</span>
                </div>
              </div>
            </Table.Cell>
            <Table.Cell>{member.role}</Table.Cell>
            <Table.Cell>
              <Chip color={member.color} size="sm" variant="soft">
                {member.status}
              </Chip>
            </Table.Cell>
            <Table.Cell align="end">
              <Button size="sm" variant="ghost">
                Edit
              </Button>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  );
}
