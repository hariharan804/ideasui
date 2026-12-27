'use client';

import type { JSX } from 'react';

import { Table } from '@ideasui/react';

export function Default(): JSX.Element {
  return (
    <Table isHoverable variant="inset">
      <Table.Caption>Recent invoices for Q4.</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Invoice</Table.Head>
          <Table.Head>Status</Table.Head>
          <Table.Head>Method</Table.Head>
          <Table.Head align="end">Amount</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell className="font-medium">INV-001</Table.Cell>
          <Table.Cell>Paid</Table.Cell>
          <Table.Cell>Credit Card</Table.Cell>
          <Table.Cell align="end">$250.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell className="font-medium">INV-002</Table.Cell>
          <Table.Cell>Pending</Table.Cell>
          <Table.Cell>Bank Transfer</Table.Cell>
          <Table.Cell align="end">$150.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell className="font-medium">INV-003</Table.Cell>
          <Table.Cell>Paid</Table.Cell>
          <Table.Cell>PayPal</Table.Cell>
          <Table.Cell align="end">$350.00</Table.Cell>
        </Table.Row>
      </Table.Body>
    </Table>
  );
}
