import type { Key } from 'react-aria-components';
import type { ReactNode } from 'react';
import type { SelectScope } from './select.types';

/** Resolves a field value or getter result for `valueScope`. */
export function resolveValueScope<T extends object>(
  item: T,
  scope: SelectScope<T, Key> | undefined,
  fallback: Key,
): Key {
  if (typeof scope === 'function') {
    return scope(item);
  }

  if (typeof scope === 'string' && scope in item) {
    const raw = (item as Record<string, unknown>)[scope];

    if (typeof raw === 'string' || typeof raw === 'number') {
      return raw;
    }
  }

  const record = item as Record<string, unknown>;

  if (typeof record.id === 'string' || typeof record.id === 'number') {
    return record.id;
  }

  return fallback;
}

/** Resolves a display label or getter result for `labelScope`. */
export function resolveLabelScope<T extends object>(
  item: T,
  scope: SelectScope<T, ReactNode> | undefined,
): ReactNode {
  if (typeof scope === 'function') {
    return scope(item);
  }

  if (typeof scope === 'string' && scope in item) {
    return (item as Record<string, unknown>)[scope] as ReactNode;
  }

  const record = item as Record<string, unknown>;
  const fallback =
    typeof record.id === 'string' || typeof record.id === 'number' ? String(record.id) : '';

  return (record.label ?? record.name ?? fallback) as ReactNode;
}
