import '@testing-library/jest-dom/vitest';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { expectAccessible } from '@ideasui/utils/test';

import {
  EmptyState,
  EmptyStateActions,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateMedia,
  EmptyStateTitle,
} from '../src';

describe('EmptyState', () => {
  it('exposes displayName and compound dot-notation references', () => {
    expect(EmptyState.displayName).toBe('IdeasUI.EmptyState');
    expect(EmptyStateMedia.displayName).toBe('IdeasUI.EmptyStateMedia');
    expect(EmptyStateHeader.displayName).toBe('IdeasUI.EmptyStateHeader');
    expect(EmptyStateTitle.displayName).toBe('IdeasUI.EmptyStateTitle');
    expect(EmptyStateDescription.displayName).toBe('IdeasUI.EmptyStateDescription');
    expect(EmptyStateActions.displayName).toBe('IdeasUI.EmptyStateActions');

    expect(EmptyState.Media).toBe(EmptyStateMedia);
    expect(EmptyState.Header).toBe(EmptyStateHeader);
    expect(EmptyState.Title).toBe(EmptyStateTitle);
    expect(EmptyState.Description).toBe(EmptyStateDescription);
    expect(EmptyState.Actions).toBe(EmptyStateActions);
  });

  it('throws when sub-components are rendered outside EmptyState', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<EmptyStateTitle>Orphan</EmptyStateTitle>)).toThrow(
      '<EmptyStateTitle> must be rendered inside <EmptyState>.',
    );
    spy.mockRestore();
  });

  it('renders shorthand props with semantic heading and actions', () => {
    render(
      <EmptyState
        action={<button type="button">Create project</button>}
        description="Get started by creating your first project."
        icon={<span>+</span>}
        title="No projects yet"
        variant="bordered"
      />,
    );

    expect(screen.getByRole('heading', { level: 3, name: 'No projects yet' })).toBeInTheDocument();
    expect(screen.getByText('Get started by creating your first project.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create project' })).toBeInTheDocument();
  });

  it('supports custom heading tag via as prop and compound composition', () => {
    render(
      <EmptyState align="start" variant="surface">
        <EmptyState.Media variant="outline">
          <span>*</span>
        </EmptyState.Media>
        <EmptyState.Header>
          <EmptyState.Title as="h2">No results</EmptyState.Title>
          <EmptyState.Description>Try clearing your filters.</EmptyState.Description>
        </EmptyState.Header>
        <EmptyState.Actions>
          <button type="button">Reset</button>
        </EmptyState.Actions>
      </EmptyState>,
    );

    expect(screen.getByRole('heading', { level: 2, name: 'No results' })).toBeInTheDocument();
  });

  it('forwards ref to the root element', () => {
    const ref = createRef<HTMLDivElement>();

    render(<EmptyState ref={ref} title="Ref check" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute('data-slot', 'empty-state');
  });

  it('has zero accessibility violations across key states', async () => {
    const { container } = render(
      <div>
        <EmptyState
          action={<button type="button">Create</button>}
          description="Create your first item."
          icon={<span>?</span>}
          title="No items"
        />
        <EmptyState
          description="Try another query."
          size="sm"
          title="Nothing found"
          variant="bordered"
        />
        <EmptyState align="start" size="lg" variant="surface">
          <EmptyState.Header>
            <EmptyState.Title as="h2">Empty workspace</EmptyState.Title>
            <EmptyState.Description>Invite teammates to begin.</EmptyState.Description>
          </EmptyState.Header>
        </EmptyState>
      </div>,
    );

    await expect(expectAccessible(container)).resolves.toBeUndefined();
  });
});
