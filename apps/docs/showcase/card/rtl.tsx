'use client';

import type { JSX } from 'react';

import { Button, Card, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  return (
    <div className="max-w-sm" dir="rtl">
      <Card>
        <Card.Header>
          <Card.Title>تقرير الأداء الشهري</Card.Title>
          <Card.Description>آخر تحديث قبل 5 دقائق</Card.Description>
        </Card.Header>
        <Card.Body>
          <Text color="secondary" size="sm">
            ارتفع معدل التفاعل بنسبة 24٪ مقارنة بالشهر الماضي.
          </Text>
        </Card.Body>
        <Card.Footer>
          <Button size="sm">عرض التفاصيل</Button>
        </Card.Footer>
      </Card>
    </div>
  );
}
