'use client';

import { useState } from 'react';
import { MapPin, RotateCcw, Search, SearchX, X } from 'lucide-react';
import { Avatar, Button, Chip, Divider, EmptyState, InputField, Text } from '@ideasui/react';

const MEMBERS = [
  { name: 'Hariharan', role: 'Design Lead', location: 'Tiruvannamalai' },
  { name: 'Lavanya', role: 'Product Manager', location: 'Chennai' },
  { name: 'Yuva', role: 'Staff Engineer', location: 'Coimbatore' },
  { name: 'Sunder', role: 'Backend Engineer', location: 'Trichy' },
  { name: 'Berlin', role: 'QA Lead', location: 'Salem' },
] as const;

const SUGGESTIONS = ['Hariharan', 'Chennai', 'Coimbatore'] as const;

export function SearchResults() {
  const [query, setQuery] = useState('devops');

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? MEMBERS.filter(
        (m) =>
          m.name.toLowerCase().includes(normalized) ||
          m.role.toLowerCase().includes(normalized) ||
          m.location.toLowerCase().includes(normalized),
      )
    : MEMBERS;

  const resultLabel = matches.length === 1 ? '1 member' : `${matches.length} members`;

  return (
    <div className="border-border-base bg-surface flex w-full max-w-xl flex-col overflow-hidden rounded-2xl border shadow-sm">
      <div className="flex flex-col gap-3 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <Text className="text-content-primary text-sm font-semibold" variant="body">
            Team Directory
          </Text>
          <Chip color={matches.length === 0 ? 'neutral' : 'primary'} size="sm" variant="soft">
            {resultLabel}
          </Chip>
        </div>

        <div className="flex items-center gap-2">
          <InputField
            className="flex-1"
            placeholder="Search by name, role, or city..."
            size="sm"
            slotProps={{ input: { 'aria-label': 'Search team members' } }}
            startContent={<Search aria-hidden="true" className="text-content-muted size-4" />}
            value={query}
            variant="outline"
            onChange={(e) => setQuery(e.target.value)}
          />
          {Boolean(query) && (
            <Button
              isIconOnly
              aria-label="Clear query"
              size="sm"
              variant="outline"
              onPress={() => setQuery('')}
            >
              <X aria-hidden="true" className="size-4" />
            </Button>
          )}
        </div>
      </div>

      <Divider />

      {matches.length === 0 ? (
        <div className="flex flex-col items-center gap-4 px-4 py-8 sm:px-6">
          <EmptyState
            action={
              <Button size="sm" variant="outline" onPress={() => setQuery('')}>
                <RotateCcw aria-hidden="true" className="size-3.5" />
                Clear search
              </Button>
            }
            className="gap-3 py-0"
            classNames={{
              media:
                'border-border-base bg-surface-subtle text-content-secondary ring-surface-muted/60 size-12 rounded-2xl border ring-8 [&_svg]:size-5',
            }}
            description={
              <>
                No team members matched{' '}
                <span className="text-content-primary font-medium">&ldquo;{query}&rdquo;</span>. Try
                searching by name, role, or city.
              </>
            }
            icon={<SearchX aria-hidden="true" />}
            role="status"
            size="sm"
            title="No matches found"
            variant="minimal"
          />

          <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
            <Text className="text-content-muted me-1 text-xs" variant="caption">
              Try:
            </Text>
            {SUGGESTIONS.map((term) => (
              <Chip
                key={term}
                mode="selectable"
                size="sm"
                variant="outline"
                onChange={() => setQuery(term)}
              >
                {term}
              </Chip>
            ))}
          </div>
        </div>
      ) : (
        <ul className="divide-border-base divide-y px-4 py-1 sm:px-5">
          {matches.map((member) => (
            <li key={member.name} className="flex items-center justify-between gap-3 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <Avatar name={member.name} size="sm" />
                <div className="flex min-w-0 flex-col">
                  <span className="text-content-primary truncate text-sm font-medium">
                    {member.name}
                  </span>
                  <span className="text-content-muted truncate text-xs">{member.role}</span>
                </div>
              </div>
              <span className="text-content-secondary flex shrink-0 items-center gap-1 text-xs">
                <MapPin aria-hidden="true" className="text-content-muted size-3.5" />
                <span>{member.location}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
