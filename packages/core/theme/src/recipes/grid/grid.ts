import type { VariantProps } from 'tailwind-variants';

import { tv } from 'tailwind-variants';

/**
 * Grid recipe — maps two-dimensional CSS Grid container props to BEM and Tailwind CSS v4 tokens.
 */
export const grid = tv({
  base: 'ideasui-grid grid',

  variants: {
    cols: {
      1: 'ideasui-grid--cols-1 grid-cols-1',
      2: 'ideasui-grid--cols-2 grid-cols-2',
      3: 'ideasui-grid--cols-3 grid-cols-3',
      4: 'ideasui-grid--cols-4 grid-cols-4',
      5: 'ideasui-grid--cols-5 grid-cols-5',
      6: 'ideasui-grid--cols-6 grid-cols-6',
      7: 'ideasui-grid--cols-7 grid-cols-7',
      8: 'ideasui-grid--cols-8 grid-cols-8',
      9: 'ideasui-grid--cols-9 grid-cols-9',
      10: 'ideasui-grid--cols-10 grid-cols-10',
      11: 'ideasui-grid--cols-11 grid-cols-11',
      12: 'ideasui-grid--cols-12 grid-cols-12',
      none: 'ideasui-grid--cols-none grid-cols-none',
    },

    rows: {
      1: 'ideasui-grid--rows-1 grid-rows-1',
      2: 'ideasui-grid--rows-2 grid-rows-2',
      3: 'ideasui-grid--rows-3 grid-rows-3',
      4: 'ideasui-grid--rows-4 grid-rows-4',
      5: 'ideasui-grid--rows-5 grid-rows-5',
      6: 'ideasui-grid--rows-6 grid-rows-6',
      none: 'ideasui-grid--rows-none grid-rows-none',
    },

    align: {
      start: 'ideasui-grid--align-start items-start',
      center: 'ideasui-grid--align-center items-center',
      end: 'ideasui-grid--align-end items-end',
      stretch: 'ideasui-grid--align-stretch items-stretch',
      baseline: 'ideasui-grid--align-baseline items-baseline',
    },

    justify: {
      start: 'ideasui-grid--justify-start justify-items-start',
      center: 'ideasui-grid--justify-center justify-items-center',
      end: 'ideasui-grid--justify-end justify-items-end',
      stretch: 'ideasui-grid--justify-stretch justify-items-stretch',
    },

    alignContent: {
      start: 'ideasui-grid--align-content-start content-start',
      center: 'ideasui-grid--align-content-center content-center',
      end: 'ideasui-grid--align-content-end content-end',
      stretch: 'ideasui-grid--align-content-stretch content-stretch',
      between: 'ideasui-grid--align-content-between content-between',
      around: 'ideasui-grid--align-content-around content-around',
      evenly: 'ideasui-grid--align-content-evenly content-evenly',
    },

    justifyContent: {
      start: 'ideasui-grid--justify-content-start justify-start',
      center: 'ideasui-grid--justify-content-center justify-center',
      end: 'ideasui-grid--justify-content-end justify-end',
      stretch: 'ideasui-grid--justify-content-stretch justify-stretch',
      between: 'ideasui-grid--justify-content-between justify-between',
      around: 'ideasui-grid--justify-content-around justify-around',
      evenly: 'ideasui-grid--justify-content-evenly justify-evenly',
    },

    autoFlow: {
      row: 'ideasui-grid--flow-row grid-flow-row',
      column: 'ideasui-grid--flow-col grid-flow-col',
      dense: 'ideasui-grid--flow-dense grid-flow-dense',
      'row-dense': 'ideasui-grid--flow-row-dense grid-flow-row-dense',
      'column-dense': 'ideasui-grid--flow-col-dense grid-flow-col-dense',
    },

    autoCols: {
      auto: 'ideasui-grid--auto-cols-auto auto-cols-auto',
      min: 'ideasui-grid--auto-cols-min auto-cols-min',
      max: 'ideasui-grid--auto-cols-max auto-cols-max',
      fr: 'ideasui-grid--auto-cols-fr auto-cols-fr',
    },

    autoRows: {
      auto: 'ideasui-grid--auto-rows-auto auto-rows-auto',
      min: 'ideasui-grid--auto-rows-min auto-rows-min',
      max: 'ideasui-grid--auto-rows-max auto-rows-max',
      fr: 'ideasui-grid--auto-rows-fr auto-rows-fr',
    },

    isInline: {
      true: 'ideasui-grid--inline inline-grid',
    },
  },

  defaultVariants: {
    align: 'stretch',
    justify: 'stretch',
    autoFlow: 'row',
    isInline: false,
  },
});

/**
 * GridItem recipe — maps CSS Grid child placement, spanning, and self-alignment props.
 */
export const gridItem = tv({
  base: 'ideasui-grid-item',

  variants: {
    colSpan: {
      1: 'ideasui-grid-item--col-span-1 col-span-1',
      2: 'ideasui-grid-item--col-span-2 col-span-2',
      3: 'ideasui-grid-item--col-span-3 col-span-3',
      4: 'ideasui-grid-item--col-span-4 col-span-4',
      5: 'ideasui-grid-item--col-span-5 col-span-5',
      6: 'ideasui-grid-item--col-span-6 col-span-6',
      7: 'ideasui-grid-item--col-span-7 col-span-7',
      8: 'ideasui-grid-item--col-span-8 col-span-8',
      9: 'ideasui-grid-item--col-span-9 col-span-9',
      10: 'ideasui-grid-item--col-span-10 col-span-10',
      11: 'ideasui-grid-item--col-span-11 col-span-11',
      12: 'ideasui-grid-item--col-span-12 col-span-12',
      full: 'ideasui-grid-item--col-span-full col-span-full',
      auto: 'col-auto',
    },

    rowSpan: {
      1: 'ideasui-grid-item--row-span-1 row-span-1',
      2: 'ideasui-grid-item--row-span-2 row-span-2',
      3: 'ideasui-grid-item--row-span-3 row-span-3',
      4: 'ideasui-grid-item--row-span-4 row-span-4',
      5: 'ideasui-grid-item--row-span-5 row-span-5',
      6: 'ideasui-grid-item--row-span-6 row-span-6',
      full: 'ideasui-grid-item--row-span-full row-span-full',
      auto: 'row-auto',
    },

    colStart: {
      1: 'col-start-1',
      2: 'col-start-2',
      3: 'col-start-3',
      4: 'col-start-4',
      5: 'col-start-5',
      6: 'col-start-6',
      7: 'col-start-7',
      8: 'col-start-8',
      9: 'col-start-9',
      10: 'col-start-10',
      11: 'col-start-11',
      12: 'col-start-12',
      13: 'col-start-13',
      auto: 'col-start-auto',
    },

    colEnd: {
      1: 'col-end-1',
      2: 'col-end-2',
      3: 'col-end-3',
      4: 'col-end-4',
      5: 'col-end-5',
      6: 'col-end-6',
      7: 'col-end-7',
      8: 'col-end-8',
      9: 'col-end-9',
      10: 'col-end-10',
      11: 'col-end-11',
      12: 'col-end-12',
      13: 'col-end-13',
      auto: 'col-end-auto',
    },

    rowStart: {
      1: 'row-start-1',
      2: 'row-start-2',
      3: 'row-start-3',
      4: 'row-start-4',
      5: 'row-start-5',
      6: 'row-start-6',
      7: 'row-start-7',
      auto: 'row-start-auto',
    },

    rowEnd: {
      1: 'row-end-1',
      2: 'row-end-2',
      3: 'row-end-3',
      4: 'row-end-4',
      5: 'row-end-5',
      6: 'row-end-6',
      7: 'row-end-7',
      auto: 'row-end-auto',
    },

    alignSelf: {
      auto: 'ideasui-grid-item--align-self-auto self-auto',
      start: 'ideasui-grid-item--align-self-start self-start',
      center: 'ideasui-grid-item--align-self-center self-center',
      end: 'ideasui-grid-item--align-self-end self-end',
      stretch: 'ideasui-grid-item--align-self-stretch self-stretch',
    },

    justifySelf: {
      auto: 'ideasui-grid-item--justify-self-auto justify-self-auto',
      start: 'ideasui-grid-item--justify-self-start justify-self-start',
      center: 'ideasui-grid-item--justify-self-center justify-self-center',
      end: 'ideasui-grid-item--justify-self-end justify-self-end',
      stretch: 'ideasui-grid-item--justify-self-stretch justify-self-stretch',
    },
  },
});

export type GridVariants = VariantProps<typeof grid>;
export type GridItemVariants = VariantProps<typeof gridItem>;
export type GridReturnType = ReturnType<typeof grid>;
export type GridItemReturnType = ReturnType<typeof gridItem>;
