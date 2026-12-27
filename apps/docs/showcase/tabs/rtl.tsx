'use client';

import type { JSX } from 'react';

import { Tabs } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-md" dir="rtl">
      <Tabs
        defaultSelectedKey="overview"
        items={[
          { id: 'overview', label: 'نظرة عامة', content: 'ملخص الأداء والإحصاءات الرئيسية.' },
          { id: 'reports', label: 'التقارير', content: 'عرض وتنزيل التقارير الشهرية.' },
          { id: 'settings', label: 'الإعدادات', content: 'إدارة تفضيلات الحساب.' },
        ]}
      />
    </div>
  );
}
