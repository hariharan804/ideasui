import '@testing-library/jest-dom';

import type { TableColumnDef, TableRowData } from '../src';

import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';
import { describe, expect, it, vi } from 'vitest';

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from '../src';

describe('Table Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Table.displayName).toBe('IdeasUI.Table');
      expect(Table.Header).toBe(TableHeader);
      expect(Table.Body).toBe(TableBody);
      expect(Table.Footer).toBe(TableFooter);
      expect(Table.Row).toBe(TableRow);
      expect(Table.Head).toBe(TableHead);
      expect(Table.Cell).toBe(TableCell);
      expect(Table.Caption).toBe(TableCaption);
    });

    it('throws when sub-components are rendered outside Table', () => {
      expect(() => render(<TableRow />)).toThrow(
        '<TableRow> must be rendered inside a <Table> component.',
      );
      expect(() => render(<TableHead>Col</TableHead>)).toThrow(
        '<TableHead> must be rendered inside a <Table> component.',
      );
    });

    it('renders compound table with forwarded ref and default scope="col"', () => {
      const ref = createRef<HTMLTableElement>();

      render(
        <Table ref={ref} variant="striped">
          <Table.Caption>Invoice summary</Table.Caption>
          <Table.Header>
            <Table.Row>
              <Table.Head>Invoice</Table.Head>
              <Table.Head align="end">Amount</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row isSelected>
              <Table.Cell>INV-001</Table.Cell>
              <Table.Cell align="end">$250.00</Table.Cell>
            </Table.Row>
          </Table.Body>
          <Table.Footer>
            <Table.Row>
              <Table.Cell>Total</Table.Cell>
              <Table.Cell align="end">$250.00</Table.Cell>
            </Table.Row>
          </Table.Footer>
        </Table>,
      );

      expect(ref.current).toHaveAttribute('data-slot', 'table');
      expect(ref.current).toHaveAttribute('data-variant', 'striped');
      expect(screen.getByRole('columnheader', { name: 'Invoice' })).toHaveAttribute('scope', 'col');
      expect(screen.getByRole('columnheader', { name: 'Amount' })).toHaveAttribute(
        'data-align',
        'end',
      );
      expect(screen.getByText('Invoice summary')).toBeInTheDocument();
      expect(screen.getByText('Total')).toBeInTheDocument();
    });
  });

  describe('Shorthand API & States', () => {
    it('renders shorthand columns/rows, custom renderer, and onRowClick', async () => {
      const user = userEvent.setup();
      const onRowClick = vi.fn();

      render(
        <Table
          isHoverable
          caption="Team members"
          columns={[
            { key: 'name', label: 'Name' },
            {
              key: 'role',
              label: 'Role',
              render: (row) => <strong>{String(row.role)}</strong>,
            },
            { key: 'status', label: 'Status' },
          ]}
          rows={[
            { id: '1', name: 'Ava Patel', role: 'Design Lead' },
            {
              id: '2',
              name: 'Liam Chen',
              role: 'Engineer',
              status: (
                row: TableRowData,
                rowIndex: number,
                column: TableColumnDef<TableRowData>,
              ) => <span>{`${String(row.name)}-${rowIndex}-${column.key}`}</span>,
            },
          ]}
          onRowClick={onRowClick}
        />,
      );

      expect(screen.getByText('Ava Patel')).toBeInTheDocument();
      expect(screen.getByText('Design Lead').tagName).toBe('STRONG');
      expect(screen.getByText('Liam Chen-1-status')).toBeInTheDocument();

      await user.click(screen.getByText('Liam Chen'));
      expect(onRowClick).toHaveBeenCalledWith(
        expect.objectContaining({ id: '2', name: 'Liam Chen', role: 'Engineer' }),
        1,
      );
    });

    it('renders emptyContent and loadingContent inside a spanning cell', () => {
      const { rerender } = render(
        <Table
          columns={[
            { key: 'a', label: 'A' },
            { key: 'b', label: 'B' },
          ]}
          emptyContent="No records found"
          rows={[]}
        />,
      );

      expect(screen.getByText('No records found')).toHaveAttribute('colSpan', '2');

      rerender(
        <Table
          isLoading
          columns={[
            { key: 'a', label: 'A' },
            { key: 'b', label: 'B' },
          ]}
          loadingContent="Fetching rows..."
          rows={[]}
        />,
      );

      expect(screen.getByText('Fetching rows...')).toHaveAttribute('colSpan', '2');
    });

    it('supports sorting columns and multiple row selection in inset variant', async () => {
      const user = userEvent.setup();
      const onSelectionChange = vi.fn();

      render(
        <Table
          columns={[
            { key: 'name', label: 'Name', allowsSorting: true },
            { key: 'role', label: 'Role' },
          ]}
          defaultSortDescriptor={{ column: 'name', direction: 'ascending' }}
          rows={[
            { id: '2', name: 'Kate Moore', role: 'CEO' },
            { id: '1', name: 'Emily Davis', role: 'PM' },
          ]}
          selectionMode="multiple"
          variant="inset"
          onSelectionChange={onSelectionChange}
        />,
      );

      expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
        'aria-sort',
        'ascending',
      );

      await user.click(screen.getByRole('button', { name: 'Name' }));
      expect(screen.getByRole('columnheader', { name: 'Name' })).toHaveAttribute(
        'aria-sort',
        'descending',
      );

      await user.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
      expect(onSelectionChange).toHaveBeenCalledWith(new Set(['2', '1']));
    });

    it('expands and collapses nested tree rows', async () => {
      const user = userEvent.setup();

      render(
        <Table
          columns={[
            { key: 'name', label: 'Name' },
            { key: 'type', label: 'Type' },
          ]}
          rows={[
            {
              id: 'docs',
              name: 'Documents',
              type: 'Directory',
              children: [{ id: 'notes', name: 'Notes.md', type: 'File' }],
            },
          ]}
          treeColumn="name"
          variant="inset"
        />,
      );

      expect(screen.queryByText('Notes.md')).not.toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Expand row' }));
      expect(screen.getByText('Notes.md')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: 'Collapse row' }));
      expect(screen.queryByText('Notes.md')).not.toBeInTheDocument();
    });

    it('sorts numeric values via sortValue and sets indeterminate state on select-all', async () => {
      const user = userEvent.setup();

      render(
        <Table
          columns={[
            { key: 'name', label: 'Name' },
            {
              key: 'score',
              label: 'Score',
              allowsSorting: true,
              sortValue: (row) => Number(row.score),
              render: (row) => <span>{`${String(row.score)} pts`}</span>,
            },
          ]}
          defaultSortDescriptor={{ column: 'score', direction: 'descending' }}
          rows={[
            { id: '1', name: 'Hariharan', score: 8 },
            { id: '2', name: 'Lavanya', score: 12 },
          ]}
          selectionMode="multiple"
        />,
      );

      const scoreCells = screen.getAllByText(/pts$/);

      expect(scoreCells[0]).toHaveTextContent('12 pts');
      expect(scoreCells[1]).toHaveTextContent('8 pts');

      const selectAll = screen.getByRole('checkbox', {
        name: 'Select all rows',
      }) as HTMLInputElement;

      await user.click(screen.getByRole('checkbox', { name: 'Select row 1' }));
      expect(selectAll.indeterminate).toBe(true);
    });

    it('resizes columns via pointer drag on resize handle', () => {
      render(
        <Table
          columns={[
            { key: 'name', label: 'Name', allowsResizing: true },
            { key: 'role', label: 'Role' },
          ]}
          rows={[{ id: '1', name: 'Hariharan', role: 'Lead' }]}
        />,
      );

      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });

      Object.defineProperty(nameHeader, 'getBoundingClientRect', {
        value: () => ({ width: 160, height: 40, top: 0, bottom: 40, left: 0, right: 160 }),
      });

      // eslint-disable-next-line testing-library/no-node-access
      const resizeHandle = nameHeader.querySelector('[aria-hidden="true"]') as HTMLSpanElement;

      /* eslint-disable testing-library/prefer-user-event -- userEvent does not support coordinate-based drag resizing */
      fireEvent.pointerDown(resizeHandle, { clientX: 160 });
      fireEvent.pointerMove(globalThis.window, { clientX: 240 });
      fireEvent.pointerUp(globalThis.window);
      /* eslint-enable testing-library/prefer-user-event */

      expect(nameHeader).toBeInTheDocument();
    });

    it('pins start and end columns with cumulative logical offsets and auto-pins selection', () => {
      render(
        <Table
          columns={[
            { key: 'id', label: 'ID', fixed: 'start', width: '90px' },
            { key: 'name', label: 'Name', fixed: 'start', width: '130px' },
            { key: 'role', label: 'Role' },
            { key: 'actions', label: 'Actions', fixed: 'end', width: '100px' },
          ]}
          rows={[{ id: '1', name: 'Hariharan', role: 'Lead', actions: 'Edit' }]}
          selectionMode="multiple"
        />,
      );

      const idHeader = screen.getByRole('columnheader', { name: 'ID' });
      const nameHeader = screen.getByRole('columnheader', { name: 'Name' });
      const actionsHeader = screen.getByRole('columnheader', { name: 'Actions' });

      expect(idHeader).toHaveAttribute('data-fixed', 'start');
      expect(idHeader.style.insetInlineStart).toBe('44px');
      expect(nameHeader).toHaveAttribute('data-fixed', 'start');
      expect(nameHeader.style.insetInlineStart).toBe('134px');
      expect(actionsHeader).toHaveAttribute('data-fixed', 'end');
      expect(actionsHeader.style.insetInlineEnd).toBe('0px');
    });
  });

  describe('Accessibility', () => {
    it('has zero vitest-axe violations across default, bordered, empty, and footer states', async () => {
      const { container } = render(
        <div>
          <Table
            caption="Team roster"
            columns={[
              { key: 'name', label: 'Name' },
              { key: 'role', label: 'Role' },
            ]}
            rows={[{ id: '1', name: 'Ava Patel', role: 'Design Lead' }]}
            variant="bordered"
          />
          <Table
            caption="Empty table"
            columns={[{ key: 'name', label: 'Name' }]}
            emptyContent="No results"
            rows={[]}
          />
          <Table>
            <Table.Caption>Totals</Table.Caption>
            <Table.Header>
              <Table.Row>
                <Table.Head>Item</Table.Head>
                <Table.Head align="end">Price</Table.Head>
              </Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row>
                <Table.Cell>Plan</Table.Cell>
                <Table.Cell align="end">$49</Table.Cell>
              </Table.Row>
            </Table.Body>
            <Table.Footer>
              <Table.Row>
                <Table.Cell>Total</Table.Cell>
                <Table.Cell align="end">$49</Table.Cell>
              </Table.Row>
            </Table.Footer>
          </Table>
        </div>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
