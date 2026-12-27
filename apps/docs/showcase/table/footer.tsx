'use client';

import type { JSX } from 'react';

import { Table } from '@ideasui/react';

export function Footer(): JSX.Element {
  return (
    <Table variant="bordered">
      <Table.Caption>Monthly invoice summary</Table.Caption>
      <Table.Header>
        <Table.Row>
          <Table.Head>Item</Table.Head>
          <Table.Head align="end">Qty</Table.Head>
          <Table.Head align="end">Unit Price</Table.Head>
          <Table.Head align="end">Subtotal</Table.Head>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        <Table.Row>
          <Table.Cell>Enterprise License</Table.Cell>
          <Table.Cell align="end">10</Table.Cell>
          <Table.Cell align="end">$49.00</Table.Cell>
          <Table.Cell align="end">$490.00</Table.Cell>
        </Table.Row>
        <Table.Row>
          <Table.Cell>Priority Support</Table.Cell>
          <Table.Cell align="end">1</Table.Cell>
          <Table.Cell align="end">$199.00</Table.Cell>
          <Table.Cell align="end">$199.00</Table.Cell>
        </Table.Row>
      </Table.Body>
      <Table.Footer>
        <Table.Row>
          <Table.Cell colSpan={3}>Total</Table.Cell>
          <Table.Cell align="end">$689.00</Table.Cell>
        </Table.Row>
      </Table.Footer>
    </Table>
  );
}
