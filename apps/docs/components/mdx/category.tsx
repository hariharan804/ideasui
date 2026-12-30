'use client';

import * as React from 'react';
import { Search, X, Layers } from 'lucide-react';
import { domMax, LazyMotion, m, MotionConfig } from 'framer-motion';
import { cn } from '@ideasui/utils';
import { InputField } from '@ideasui/react';
import type { StatusChipStatus } from './status-chip';
import { Item } from './item';
import { getComponentInfo } from '@/components-registry';

const COMPONENT_GROUPS = [
  {
    category: 'Buttons',
    shortLabel: 'Buttons',
    title: 'Buttons & Actions',
    components: ['button', 'button-group', 'close-button', 'toggle-button', 'toggle-button-group'],
  },
  {
    category: 'Forms',
    shortLabel: 'Forms',
    title: 'Forms & Inputs',
    components: [
      'checkbox',
      'checkbox-group',
      'date-picker',
      'date-range-picker',
      'description',
      'error-message',
      'file-upload',
      'form',
      'input',
      'input-field',
      'input-otp',
      'label',
      'radio',
      'radio-group',
      'search-field',
      'select',
      'switch',
      'textfield',
      'textarea',
      'time-picker',
      'time-clock-picker',
    ],
  },
  {
    category: 'Media',
    shortLabel: 'Media',
    title: 'Media & Display',
    components: ['image', 'avatar', 'divider', 'chip', 'badge'],
  },
  {
    category: 'DataDisplay',
    shortLabel: 'Data',
    title: 'Data Display',
    components: ['table', 'calendar', 'range-calendar', 'time-clock', 'empty-state'],
  },
  {
    category: 'Typography',
    shortLabel: 'Type',
    title: 'Typography',
    components: ['text', 'kbd'],
  },
  {
    category: 'Navigation',
    shortLabel: 'Nav',
    title: 'Navigation',
    components: [
      'accordion',
      'breadcrumb',
      'disclosure',
      'link',
      'pagination',
      'sidebar',
      'stepper',
      'tabs',
    ],
  },
  {
    category: 'Feedback',
    shortLabel: 'Feedback',
    title: 'Feedback',
    components: ['alert', 'meter', 'progressbar', 'progresscircle', 'skeleton', 'spinner'],
  },
  {
    category: 'Layout',
    shortLabel: 'Layout',
    title: 'Layout',
    components: ['box', 'stack', 'grid', 'card', 'separator', 'surface', 'toolbar'],
  },
  {
    category: 'Overlays',
    shortLabel: 'Overlays',
    title: 'Overlays',
    components: ['modal', 'drawer', 'toast', 'popover', 'tooltip', 'dropdown-menu'],
  },
] as const;

interface ComponentWithStatus {
  component: NonNullable<ReturnType<typeof getComponentInfo>>;
  status?: StatusChipStatus;
}

interface ActiveGroup {
  category: string;
  title: string;
  components: ComponentWithStatus[];
}

interface CategoryProperties {
  category?: string;
}

function getComponentWithStatus(name: string): ComponentWithStatus | null {
  const componentInfo = getComponentInfo(name);

  if (!componentInfo) return null;

  const status: StatusChipStatus | undefined = componentInfo.status
    ? (componentInfo.status as StatusChipStatus)
    : undefined;

  return { component: componentInfo, status };
}

interface CategoryGroup {
  readonly category: string;
  readonly shortLabel: string;
  readonly title: string;
  readonly components: readonly string[];
}

function filterGroupComponents(
  groups: readonly CategoryGroup[],
  searchQuery: string,
): ActiveGroup[] {
  const query = searchQuery.trim().toLowerCase();

  return groups
    .map((group) => {
      const items = group.components
        .map((element) => getComponentWithStatus(element))
        .filter((item): item is ComponentWithStatus => {
          if (!item) return false;
          if (!query) return true;
          const { name, title, description } = item.component;

          return (
            name.toLowerCase().includes(query) ||
            title.toLowerCase().includes(query) ||
            description.toLowerCase().includes(query)
          );
        });

      return {
        category: group.category,
        title: group.title,
        components: items,
      };
    })
    .filter((g) => g.components.length > 0);
}

function CategoryToolbar({
  searchQuery,
  onSearchChange,
  totalCount,
  filteredCount,
}: Readonly<{
  searchQuery: string;
  onSearchChange: (val: string) => void;
  totalCount: number;
  filteredCount: number;
}>) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full max-w-sm">
        <InputField
          aria-label="Filter components"
          classNames={{ wrapper: 'bg-background rounded-full border-border-base/80' }}
          endContent={
            searchQuery ? (
              <button
                aria-label="Clear filter"
                className="text-content-tertiary hover:text-content-primary cursor-pointer p-0.5 transition-colors"
                type="button"
                onClick={() => onSearchChange('')}
              >
                <X className="h-4 w-4" />
              </button>
            ) : null
          }
          placeholder="Filter components..."
          size="sm"
          startContent={<Search className="text-content-tertiary h-4 w-4 shrink-0" />}
          value={searchQuery}
          variant="outline"
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="text-content-secondary flex items-center gap-2 text-[13px] font-medium">
        <Layers className="h-3.5 w-3.5" />
        <span>
          {filteredCount === totalCount
            ? `${totalCount} components available`
            : `${filteredCount} of ${totalCount} components`}
        </span>
      </div>
    </div>
  );
}

function CategoryTabs({
  tabs,
  selectedTab,
  onTabSelect,
}: Readonly<{
  tabs: { id: string; label: string; fullLabel: string; count: number }[];
  selectedTab: string;
  onTabSelect: (id: string) => void;
}>) {
  return (
    <div
      aria-label="Filter by category"
      className="border-border-base/70 -mx-1 flex [scrollbar-width:none] items-center gap-0.5 overflow-x-auto border-b px-1 [&::-webkit-scrollbar]:hidden"
      role="tablist"
    >
      {tabs.map((tab) => {
        const isSelected = selectedTab === tab.id;

        return (
          <button
            key={tab.id}
            aria-label={`${tab.fullLabel} (${tab.count})`}
            aria-selected={isSelected}
            className={cn(
              'focus-visible:outline-border-focus relative inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-t-lg px-2.5 py-2.5 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-[-2px]',
              isSelected ? 'text-primary' : 'text-content-secondary hover:text-content-primary',
            )}
            role="tab"
            type="button"
            onClick={() => onTabSelect(tab.id)}
          >
            <span>{tab.label}</span>
            <span
              className={cn(
                'text-[12px] font-medium tabular-nums transition-colors duration-150',
                isSelected ? 'text-primary' : 'text-content-secondary',
              )}
            >
              {tab.count}
            </span>
            {isSelected ? (
              <m.span
                aria-hidden="true"
                className="bg-primary absolute inset-x-2 bottom-0 h-0.5 rounded-full"
                layoutId="catalog-category-indicator"
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              />
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export function Category(properties: Readonly<CategoryProperties>) {
  const { category } = properties;
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedTab, setSelectedTab] = React.useState('all');

  const baseGroups = React.useMemo(() => {
    return filterGroupComponents(COMPONENT_GROUPS, '');
  }, []);

  const totalCount = React.useMemo(() => {
    return baseGroups.reduce((acc, g) => acc + g.components.length, 0);
  }, [baseGroups]);

  const activeGroups = React.useMemo(() => {
    const filtered = filterGroupComponents(COMPONENT_GROUPS, searchQuery);

    if (category && category !== 'all') {
      return filtered.filter((g) => g.category.toLowerCase() === category.toLowerCase());
    }
    if (selectedTab !== 'all') {
      return filtered.filter((g) => g.category.toLowerCase() === selectedTab.toLowerCase());
    }

    return filtered;
  }, [category, selectedTab, searchQuery]);

  const filteredCount = React.useMemo(() => {
    return activeGroups.reduce((acc, g) => acc + g.components.length, 0);
  }, [activeGroups]);

  const tabs = React.useMemo(() => {
    const list = [{ id: 'all', label: 'All', fullLabel: 'All components', count: totalCount }];

    for (const g of baseGroups) {
      const meta = COMPONENT_GROUPS.find((item) => item.category === g.category);

      list.push({
        id: g.category.toLowerCase(),
        label: meta?.shortLabel ?? g.title,
        fullLabel: g.title,
        count: g.components.length,
      });
    }

    return list;
  }, [baseGroups, totalCount]);

  if (baseGroups.length === 0) return null;

  return (
    <LazyMotion strict features={domMax}>
      <MotionConfig reducedMotion="user">
        <div className="not-prose my-6 flex flex-col gap-6">
          <CategoryToolbar
            filteredCount={filteredCount}
            searchQuery={searchQuery}
            totalCount={totalCount}
            onSearchChange={setSearchQuery}
          />

          {(!category || category === 'all') && (
            <CategoryTabs selectedTab={selectedTab} tabs={tabs} onTabSelect={setSelectedTab} />
          )}

          {activeGroups.length === 0 ? (
            <div className="border-border-base rounded-2xl border border-dashed p-8 text-center">
              <p className="text-content-secondary text-sm">
                No components found matching &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                className="text-primary mt-2 cursor-pointer text-[13px] font-medium hover:underline"
                type="button"
                onClick={() => setSearchQuery('')}
              >
                Clear filter
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-10">
              {activeGroups.map(({ category: groupCategory, title, components }) => (
                <div key={groupCategory} className="flex flex-col gap-4">
                  <div className="flex items-baseline gap-2.5">
                    <h2 className="hero-ink text-xl font-bold tracking-[-0.025em]">{title}</h2>
                    <span className="text-content-tertiary text-[13px] font-medium tabular-nums">
                      {components.length}
                    </span>
                  </div>

                  <div
                    className="grid gap-5"
                    style={{
                      gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                    }}
                  >
                    {components.map(({ component, status }) => (
                      <Item
                        key={component.name}
                        component={component}
                        openInNewTab={false}
                        status={status}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

Category.displayName = 'IdeasUI.Category';
