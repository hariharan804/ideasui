import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';

import { Sidebar } from '../src';

describe('Sidebar Component Suite', () => {
  it('renders shorthand items and fires onNavigate', async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();

    render(
      <Sidebar.Provider>
        <Sidebar
          activeKey="home"
          header={<span>IdeasUI</span>}
          items={[
            { id: 'home', label: 'Home' },
            { id: 'settings', label: 'Settings', badge: '2' },
          ]}
          onNavigate={onNavigate}
        />
        <Sidebar.Inset>
          <Sidebar.Trigger />
        </Sidebar.Inset>
      </Sidebar.Provider>,
    );

    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page');

    await user.click(screen.getByRole('button', { name: 'Settings' }));
    expect(onNavigate).toHaveBeenCalledWith('settings');
  });

  it('toggles collapsed state via Sidebar.Trigger', async () => {
    const user = userEvent.setup();

    render(
      <Sidebar.Provider>
        <Sidebar collapsible="icon" items={[{ id: 'home', label: 'Home' }]} />
        <Sidebar.Inset>
          <Sidebar.Trigger />
        </Sidebar.Inset>
      </Sidebar.Provider>,
    );

    const aside = screen.getByRole('complementary');

    expect(aside).toHaveAttribute('data-state', 'expanded');

    await user.click(screen.getByRole('button', { name: 'Toggle sidebar', expanded: true }));
    expect(aside).toHaveAttribute('data-state', 'collapsed');
  });

  it('expands nested submenu items', async () => {
    const user = userEvent.setup();

    render(
      <Sidebar.Provider>
        <Sidebar>
          <Sidebar.Content>
            <Sidebar.Menu>
              <Sidebar.Submenu label="Organization">
                <Sidebar.Item href="/members">Members</Sidebar.Item>
                <Sidebar.Item href="/roles">Roles</Sidebar.Item>
              </Sidebar.Submenu>
            </Sidebar.Menu>
          </Sidebar.Content>
        </Sidebar>
        <Sidebar.Inset>Main</Sidebar.Inset>
      </Sidebar.Provider>,
    );

    expect(screen.queryByRole('link', { name: 'Members' })).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Organization' }));
    expect(screen.getByRole('link', { name: 'Members' })).toBeInTheDocument();
  });

  it('passes vitest-axe with zero violations', async () => {
    const { container } = render(
      <Sidebar.Provider>
        <Sidebar
          activeKey="home"
          header={<span>App</span>}
          items={[
            { id: 'home', label: 'Home', href: '/' },
            { id: 'team', label: 'Team', href: '/team' },
          ]}
        />
        <Sidebar.Inset>
          <Sidebar.Trigger />
          <h1>Dashboard</h1>
        </Sidebar.Inset>
      </Sidebar.Provider>,
    );

    const results = await axe(container);

    expect(results.violations).toEqual([]);
  });
});
