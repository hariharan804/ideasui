'use client';

import { ShoppingBag } from 'lucide-react';
import { Button, Chip, Drawer } from '@ideasui/react';

const CART_ITEMS = [
  { name: 'IdeasUI Pro License', meta: 'Annual • Team (5 seats)', price: '$149.00' },
  { name: 'Theme Studio Add-on', meta: 'OKLCH Scale Generator', price: '$39.00' },
  { name: 'Priority Support', meta: '12-month SLA', price: '$49.00' },
];

export function ShoppingCart() {
  return (
    <Drawer placement="end" size="md">
      <Drawer.Trigger>
        <Button variant="outline">
          <ShoppingBag aria-hidden="true" className="size-4" />
          Cart (3)
        </Button>
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <div className="flex items-center gap-2">
            <Drawer.Title>Your Cart</Drawer.Title>
            <Chip color="primary" size="sm" variant="soft">
              3 items
            </Chip>
          </div>
          <Drawer.Description>Review items before proceeding to checkout.</Drawer.Description>
        </Drawer.Header>
        <Drawer.Body>
          <ul className="divide-border-base divide-y">
            {CART_ITEMS.map((item) => (
              <li key={item.name} className="flex items-start justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="text-content-primary text-sm font-medium">{item.name}</p>
                  <p className="text-content-muted mt-0.5 text-xs">{item.meta}</p>
                </div>
                <span className="text-content-primary shrink-0 text-sm font-semibold tabular-nums">
                  {item.price}
                </span>
              </li>
            ))}
          </ul>
          <div className="bg-surface-subtle mt-4 flex items-center justify-between rounded-xl p-3.5 text-sm">
            <span className="text-content-secondary font-medium">Subtotal</span>
            <span className="text-content-primary text-base font-bold tabular-nums">$237.00</span>
          </div>
        </Drawer.Body>
        <Drawer.Footer>
          <Drawer.CloseButton
            aria-label="Continue shopping"
            className="border-border-base h-9 w-auto rounded-lg border px-3 text-xs font-medium"
          >
            Continue
          </Drawer.CloseButton>
          <Button color="primary" size="sm">
            Checkout
          </Button>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer>
  );
}
