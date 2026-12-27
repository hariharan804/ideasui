'use client';

import type { TableColumnDef, TableRowData } from '@ideasui/react';
import type { JSX } from 'react';

import { Chip, Table } from '@ideasui/react';

const COLUMNS: readonly TableColumnDef<TableRowData>[] = [
  { key: 'name', label: 'الاسم' },
  { key: 'role', label: 'الدور' },
  { key: 'status', label: 'الحالة', align: 'end' },
];

const ROWS: readonly TableRowData[] = [
  {
    id: '1',
    name: 'سارة علي',
    role: 'مصممة منتجات',
    status: (
      <Chip color="success" size="sm" variant="soft">
        نشط
      </Chip>
    ),
  },
  {
    id: '2',
    name: 'عمر حسن',
    role: 'مهندس برمجيات',
    status: (
      <Chip color="warning" size="sm" variant="soft">
        مدعو
      </Chip>
    ),
  },
];

export function Rtl(): JSX.Element {
  return (
    <div className="w-full" dir="rtl">
      <Table isHoverable caption="أعضاء الفريق" columns={COLUMNS} rows={ROWS} variant="striped" />
    </div>
  );
}
