'use client';

import type { JSX } from 'react';

import { useState } from 'react';
import { Button, Modal, Text } from '@ideasui/react';

export function Rtl(): JSX.Element {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div dir="rtl">
      <Button onPress={() => setIsOpen(true)}>فتح النافذة</Button>
      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <Modal.Header>
          <Modal.Title>تأكيد الإجراء</Modal.Title>
          <Modal.CloseButton aria-label="إغلاق" />
        </Modal.Header>
        <Modal.Body>
          <Text color="secondary" size="sm">
            هل أنت متأكد من رغبتك في حفظ هذه التغييرات؟
          </Text>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="outline" onPress={() => setIsOpen(false)}>
            إلغاء
          </Button>
          <Button onPress={() => setIsOpen(false)}>تأكيد</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}
