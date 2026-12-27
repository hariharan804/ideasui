'use client';

import { Button, toast } from '@ideasui/react';

export function Rtl() {
  return (
    <div dir="rtl">
      <Button
        size="sm"
        onPress={() =>
          toast.success('تم إنشاء الحدث بنجاح', {
            position: 'bottom-left',
            description: 'الإثنين، 3 يناير الساعة 6:00 مساءً',
          })
        }
      >
        إظهار إشعار RTL
      </Button>
    </div>
  );
}
