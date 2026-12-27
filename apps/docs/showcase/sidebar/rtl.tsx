'use client';

import type { JSX } from 'react';

import { Sidebar } from '@ideasui/react';
import { Folder, Home, Settings } from 'lucide-react';

export function Rtl(): JSX.Element {
  return (
    <div className="border-border-base h-64 w-full overflow-hidden rounded-xl border" dir="rtl">
      <Sidebar.Provider className="h-full">
        <Sidebar collapsible="icon" variant="sidebar">
          <Sidebar.Header>
            <span className="bg-primary text-on-primary inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold">
              م
            </span>
            <span className="text-content-primary truncate text-sm font-semibold group-data-[collapsible=icon]/sidebar:group-data-[state=collapsed]/sidebar:hidden">
              مساحة العمل
            </span>
          </Sidebar.Header>
          <Sidebar.Content>
            <Sidebar.Group>
              <Sidebar.GroupLabel>القائمة الرئيسية</Sidebar.GroupLabel>
              <Sidebar.Menu>
                <Sidebar.Item isActive icon={<Home className="size-4" />}>
                  لوحة التحكم
                </Sidebar.Item>
                <Sidebar.Item icon={<Folder className="size-4" />}>المشاريع</Sidebar.Item>
                <Sidebar.Item icon={<Settings className="size-4" />}>الإعدادات</Sidebar.Item>
              </Sidebar.Menu>
            </Sidebar.Group>
          </Sidebar.Content>
        </Sidebar>
        <Sidebar.Inset>
          <div className="border-border-base flex items-center gap-2 border-b px-4 py-2.5">
            <Sidebar.Trigger aria-label="تبديل القائمة الجانبية" />
            <span className="text-content-primary text-sm font-medium">لوحة التحكم</span>
          </div>
          <div className="text-content-secondary p-4 text-sm">
            تتحاذى القائمة الجانبية والأيقونات والنصوص تلقائياً من اليمين إلى اليسار.
          </div>
        </Sidebar.Inset>
      </Sidebar.Provider>
    </div>
  );
}
