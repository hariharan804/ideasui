'use client';

import { CreditCard, PackageCheck, User } from 'lucide-react';
import { Stepper } from '@ideasui/react';

export function Icons() {
  return (
    <div className="w-full max-w-2xl">
      <Stepper
        activeStep={1}
        steps={[
          { id: 'account', title: 'Account', icon: <User aria-hidden="true" /> },
          { id: 'payment', title: 'Payment', icon: <CreditCard aria-hidden="true" /> },
          { id: 'review', title: 'Review', icon: <PackageCheck aria-hidden="true" /> },
        ]}
      />
    </div>
  );
}
