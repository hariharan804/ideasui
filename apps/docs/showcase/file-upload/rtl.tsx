'use client';

import { FileUpload } from '@ideasui/react';

export function Rtl() {
  return (
    <div className="w-full max-w-lg" dir="rtl">
      <FileUpload
        multiple
        description="اسحب الملفات وأفلتها هنا أو انقر للاستعراض (بحد أقصى 5 ميجابايت)."
        label="المرفقات"
        variant="card"
      />
    </div>
  );
}
