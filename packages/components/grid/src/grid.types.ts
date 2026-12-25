import type { BoxProps, BoxSpacing } from '@ideasui/box';
import type { ElementType } from 'react';

/** Numeric column counts supported by the Grid recipe. */
export type GridNumericCols = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

/** Numeric row counts supported by the Grid recipe. */
export type GridNumericRows = 1 | 2 | 3 | 4 | 5 | 6;

/** CSS `grid-template-columns` value: numeric 1–12, `'none'`, or custom track string. */
export type GridCols = GridNumericCols | 'none' | (string & {});

/** CSS `grid-template-rows` value: numeric 1–6, `'none'`, or custom track string. */
export type GridRows = GridNumericRows | 'none' | (string & {});

/** Number of columns/rows a `GridItem` spans, `'full'`, or `'auto'`. */
export type GridColSpan = GridNumericCols | 'full' | 'auto';
export type GridRowSpan = GridNumericRows | 'full' | 'auto';

/** Explicit CSS Grid line numbers (1-based) or `'auto'`. */
export type GridColLine = GridNumericCols | 13 | 'auto';
export type GridRowLine = GridNumericRows | 7 | 'auto';

/** CSS `grid-auto-flow` placement algorithm values. */
export type GridAutoFlow = 'row' | 'column' | 'dense' | 'row-dense' | 'column-dense';

/** CSS `grid-auto-columns` / `grid-auto-rows` sizing tokens. */
export type GridAutoTrack = 'auto' | 'min' | 'max' | 'fr';

/** Cross-axis alignment of all grid cells (`align-items`). */
export type GridAlignItems = 'start' | 'center' | 'end' | 'stretch' | 'baseline';

/** Inline-axis alignment of all grid cells (`justify-items`). */
export type GridJustifyItems = 'start' | 'center' | 'end' | 'stretch';

/** Block-axis distribution of grid tracks (`align-content`). */
export type GridAlignContent =
  'start' | 'center' | 'end' | 'stretch' | 'between' | 'around' | 'evenly';

/** Inline-axis distribution of grid tracks (`justify-content`). */
export type GridJustifyContent =
  'start' | 'center' | 'end' | 'stretch' | 'between' | 'around' | 'evenly';

/** Single-cell `align-self` override. */
export type GridAlignSelf = 'auto' | 'start' | 'center' | 'end' | 'stretch';

/** Single-cell `justify-self` override. */
export type GridJustifySelf = 'auto' | 'start' | 'center' | 'end' | 'stretch';

/** Own props specific to the Grid container component. */
export interface GridOwnProps {
  /** `grid-template-columns` — number 1–12, `'none'`, or custom CSS track string. */
  readonly cols?: GridCols;
  /** `grid-template-rows` — number 1–6, `'none'`, or custom CSS track string. */
  readonly rows?: GridRows;
  /** `grid-template-areas` — named area layout template string. */
  readonly areas?: string;
  /** Gap between all cells mapped to the spacing scale. */
  readonly gap?: BoxSpacing;
  /** Column gap mapped to the spacing scale. */
  readonly gapX?: BoxSpacing;
  /** Row gap mapped to the spacing scale. */
  readonly gapY?: BoxSpacing;
  /** `align-items` for all cells. @default 'stretch' */
  readonly align?: GridAlignItems;
  /** `justify-items` for all cells. @default 'stretch' */
  readonly justify?: GridJustifyItems;
  /** `align-content` distribution of rows. */
  readonly alignContent?: GridAlignContent;
  /** `justify-content` distribution of columns. */
  readonly justifyContent?: GridJustifyContent;
  /** `grid-auto-flow` placement algorithm. @default 'row' */
  readonly autoFlow?: GridAutoFlow;
  /** `grid-auto-columns` implicit track sizing. */
  readonly autoCols?: GridAutoTrack;
  /** `grid-auto-rows` implicit track sizing. */
  readonly autoRows?: GridAutoTrack;
  /** When `true`, renders `inline-grid` instead of `grid`. @default false */
  readonly isInline?: boolean;
}

/** Polymorphic Grid props built on top of `BoxProps<T>`. */
export type GridProps<T extends ElementType = 'div'> = Omit<
  BoxProps<T>,
  'display' | 'cols' | 'rows' | 'gap' | 'gapX' | 'gapY' | 'align' | 'justify'
> &
  GridOwnProps;

/** Own props specific to the GridItem child component. */
export interface GridItemOwnProps {
  /** Number of columns to span (1–12), `'full'`, or `'auto'`. */
  readonly colSpan?: GridColSpan;
  /** Number of rows to span (1–6), `'full'`, or `'auto'`. */
  readonly rowSpan?: GridRowSpan;
  /** `grid-column-start` line (1–13) or `'auto'`. */
  readonly colStart?: GridColLine;
  /** `grid-column-end` line (1–13) or `'auto'`. */
  readonly colEnd?: GridColLine;
  /** `grid-row-start` line (1–7) or `'auto'`. */
  readonly rowStart?: GridRowLine;
  /** `grid-row-end` line (1–7) or `'auto'`. */
  readonly rowEnd?: GridRowLine;
  /** `grid-area` named template area placement. */
  readonly area?: string;
  /** `align-self` override for this cell. */
  readonly alignSelf?: GridAlignSelf;
  /** `justify-self` override for this cell. */
  readonly justifySelf?: GridJustifySelf;
}

/** Polymorphic GridItem props built on top of `BoxProps<T>`. */
export type GridItemProps<T extends ElementType = 'div'> = Omit<BoxProps<T>, 'display'> &
  GridItemOwnProps;
