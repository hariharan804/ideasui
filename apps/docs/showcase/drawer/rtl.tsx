'use client';

import { Button, Drawer } from '@ideasui/react';

export function Rtl() {
  return (
    <div dir="rtl">
      <Drawer placement="end" size="sm">
        <Drawer.Trigger>
          <Button variant="outline">فتح اللوحة الجانبية</Button>
        </Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>تفاصيل مساحة العمل</Drawer.Title>
            <Drawer.Description>
              تنعكس اتجاهات التمرير والحواف تلقائياً في وضع RTL.
            </Drawer.Description>
          </Drawer.Header>
          <Drawer.Body>
            <p className="text-content-secondary text-sm leading-relaxed">
              محتوى اللوحة الجانبية يظهر بمحاذاة منطقية صحيحة دون أي تنسيق إضافي.
            </p>
          </Drawer.Body>
          <Drawer.Footer>
            <Button color="primary" size="sm">
              حفظ التغييرات
            </Button>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer>
    </div>
  );
}
