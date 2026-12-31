# @ideasui/date-core

Universal, zero-DOM date engine and headless calendar/range hooks powered by `@internationalized/date` for Web, React Native, and standalone Calendar apps.

[![npm version](https://img.shields.io/npm/v/@ideasui/date-core.svg)](https://www.npmjs.com/package/@ideasui/date-core)
[![License](https://img.shields.io/npm/l/@ideasui/date-core.svg)](https://github.com/ideas2logic-lab/ideasui/blob/master/LICENSE)

**[Read the full documentation →](https://ideasui.com/react/docs/components/calendar)**

## Install

```bash
pnpm add @ideasui/date-core
```

## Exports

- **Re-exported `@internationalized/date` primitives:** `CalendarDate`, `CalendarDateTime`, `ZonedDateTime`, `endOfMonth`, `endOfWeek`, `getLocalTimeZone`, `getWeeksInMonth`, `isSameDay`, `isSameMonth`, `isSameYear`, `isToday`, `isWeekend`, `parseDate`, `startOfMonth`, `startOfWeek`, `toCalendarDate`, `today`, `DateValue`
- **Date adapters:** `coerceToCalendarDate`, `fromISODate`, `fromJSDate`, `isValidDateValue`, `toISODate`, `toJSDate`, `toUTCISOString`
- **Formatting:** `formatDate`, `formatDateValue`, `formatMonthYear`, `formatRange`, `getMonthNames`, `getWeekdayNames`, `parseDateValue` (`DatePattern`)
- **Calendar math:** `buildDecadeGrid`, `buildMonthMatrix`, `buildWeekDays`, `buildYearGrid`, `clampDate`, `isDateDisabled`
- **Range helpers:** `getDefaultPresets`, `getDefaultRangePresets`, `isDateInRange`, `isRangeEnd`, `isRangeStart`, `normalizeRange`
- **Keyboard & parsing:** `getNextCalendarGridDate`, `parseFlexibleDateInput`, `parseFlexibleRangeInput` (`CalendarGridKeyOptions`)
- **Time helpers:** `buildMinuteOptions`, `formatTimeDisplay`, `formatTimeISO`, `getDefaultTimePresets`, `isTimeDisabled`, `isTimeEqual`, `padTwo`, `parseFlexibleTimeInput`, `parseTimeInput`, `to24Hour`, `toTotalMinutes`, `toTotalSeconds` (`TimeInput`, `TimePreset`, `TimeValue`)
- **Headless hooks:** `useCalendarNavigation`, `useDateSelection`, `useRangeSelection`
- **Core types:** `CalendarDayCell`, `CalendarMonthItem`, `CalendarView`, `CalendarYearItem`, `DateConstraints`, `DateInput`, `DatePreset`, `DateRange`, `DateSelectionMode`, `DisabledDateRule`, `FirstDayOfWeek`, `MonthMatrixOptions`, `PartialDateRange`, `UseCalendarNavigationOptions`, `UseDateSelectionOptions`, `UseRangeSelectionOptions`

## License

MIT © [IdeasUI](https://ideasui.com)
