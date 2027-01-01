import '@testing-library/jest-dom';

import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectAccessible } from '@ideasui/utils/test';

import { Tab, TabList, TabPanel, Tabs } from '../src';

describe('Tabs Component Suite', () => {
  describe('Anatomy, Display Names & Compound API', () => {
    it('sets correct displayNames and compound dot-notation references', () => {
      expect(Tabs.displayName).toBe('IdeasUI.Tabs');
      expect(TabList.displayName).toBe('IdeasUI.TabList');
      expect(Tab.displayName).toBe('IdeasUI.Tab');
      expect(TabPanel.displayName).toBe('IdeasUI.TabPanel');
      expect(Tabs.List).toBe(TabList);
      expect(Tabs.Tab).toBe(Tab);
      expect(Tabs.Panel).toBe(TabPanel);
    });

    it('throws when sub-components are rendered outside Tabs', () => {
      const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

      expect(() => render(<Tab id="orphan">Orphan</Tab>)).toThrow(
        '[IdeasUI] Tab must be used inside a Tabs component.',
      );

      consoleError.mockRestore();
    });

    it('renders data-slot attributes and switches panels on click', async () => {
      const user = userEvent.setup();

      render(
        <Tabs data-testid="tabs" defaultSelectedKey="overview">
          <Tabs.List aria-label="Sections">
            <Tabs.Tab id="overview">Overview</Tabs.Tab>
            <Tabs.Tab id="settings">Settings</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="overview">Overview content</Tabs.Panel>
          <Tabs.Panel id="settings">Settings content</Tabs.Panel>
        </Tabs>,
      );

      expect(screen.getByTestId('tabs')).toHaveAttribute('data-slot', 'tabs');
      expect(screen.getByRole('tablist')).toHaveAttribute('data-slot', 'tab-list');
      expect(screen.getByText('Overview content')).toBeInTheDocument();
      expect(screen.queryByText('Settings content')).not.toBeInTheDocument();

      await user.click(screen.getByRole('tab', { name: 'Settings' }));
      expect(screen.getByText('Settings content')).toBeInTheDocument();
      expect(screen.queryByText('Overview content')).not.toBeInTheDocument();
    });

    it('forwards refs cleanly', () => {
      const reference = createRef<HTMLDivElement>();

      render(
        <Tabs ref={reference} defaultSelectedKey="a">
          <TabList aria-label="Test">
            <Tab id="a">A</Tab>
          </TabList>
          <TabPanel id="a">Panel A</TabPanel>
        </Tabs>,
      );

      expect(reference.current).toBeInstanceOf(HTMLDivElement);
    });
  });

  describe('Variants, Sizes, Orientation & Controlled Mode', () => {
    it.each(['solid', 'underline', 'bordered', 'light'] as const)(
      'applies variant="%s"',
      (variant) => {
        render(
          <Tabs defaultSelectedKey="a" variant={variant}>
            <TabList aria-label="Variants">
              <Tab id="a">Tab A</Tab>
            </TabList>
            <TabPanel id="a">Content</TabPanel>
          </Tabs>,
        );

        expect(screen.getByRole('tablist')).toHaveClass(`ideasui-tabs__list--${variant}`);
      },
    );

    it('supports vertical orientation and fullWidth', () => {
      render(
        <Tabs fullWidth data-testid="tabs" defaultSelectedKey="a" orientation="vertical">
          <TabList aria-label="Vertical">
            <Tab id="a">Tab A</Tab>
          </TabList>
          <TabPanel id="a">Vertical content</TabPanel>
        </Tabs>,
      );

      expect(screen.getByTestId('tabs')).toHaveAttribute('data-orientation', 'vertical');
      expect(screen.getByTestId('tabs')).toHaveClass('ideasui-tabs--vertical');
      expect(screen.getByRole('tablist')).toHaveClass('w-full');
    });

    it('supports keyboard ArrowRight navigation and skips disabled tabs', async () => {
      const user = userEvent.setup();

      render(
        <Tabs defaultSelectedKey="a" disabledKeys={['b']}>
          <TabList aria-label="Keyboard">
            <Tab id="a">First</Tab>
            <Tab id="b">Disabled</Tab>
            <Tab id="c">Third</Tab>
          </TabList>
          <TabPanel id="a">Panel A</TabPanel>
          <TabPanel id="b">Panel B</TabPanel>
          <TabPanel id="c">Panel C</TabPanel>
        </Tabs>,
      );

      const firstTab = screen.getByRole('tab', { name: 'First' });

      firstTab.focus();
      await user.keyboard('{ArrowRight}');

      expect(screen.getByRole('tab', { name: 'Third' })).toHaveAttribute('aria-selected', 'true');
      expect(screen.getByText('Panel C')).toBeInTheDocument();
    });

    it('renders startContent and endContent slots inside Tab', () => {
      render(
        <Tabs defaultSelectedKey="inbox">
          <TabList aria-label="Mail">
            <Tab
              endContent={<span data-testid="count">4</span>}
              id="inbox"
              startContent={<span data-testid="icon">*</span>}
            >
              Inbox
            </Tab>
          </TabList>
          <TabPanel id="inbox">Messages</TabPanel>
        </Tabs>,
      );

      expect(screen.getByTestId('icon')).toBeInTheDocument();
      expect(screen.getByTestId('count')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('horizontal tabs have zero a11y violations', async () => {
      const { container } = render(
        <Tabs defaultSelectedKey="overview" variant="underline">
          <Tabs.List aria-label="Project sections">
            <Tabs.Tab id="overview">Overview</Tabs.Tab>
            <Tabs.Tab id="analytics">Analytics</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel id="overview">Overview content</Tabs.Panel>
          <Tabs.Panel id="analytics">Analytics content</Tabs.Panel>
        </Tabs>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });

    it('vertical tabs have zero a11y violations', async () => {
      const { container } = render(
        <Tabs defaultSelectedKey="general" orientation="vertical" variant="light">
          <TabList aria-label="Settings">
            <Tab id="general">General</Tab>
            <Tab id="security">Security</Tab>
          </TabList>
          <TabPanel id="general">General settings</TabPanel>
          <TabPanel id="security">Security settings</TabPanel>
        </Tabs>,
      );

      await expect(expectAccessible(container)).resolves.toBeUndefined();
    });
  });
});
