import type { StackAlign, StackDirection, StackJustify, StackSpacing } from './Stack.types';

export const COMPONENT_NAME_STACK = 'Stack';
export const STACK_ROOT_CLASS = 'Bear-Stack';
export const STACK_DEFAULT_SPACING: StackSpacing = 2;
export const STACK_DEFAULT_DIRECTION: StackDirection = 'column';

export const STACK_DIRECTION_CLASSES: Record<StackDirection, string> = {
  row: 'bear-flex-row',
  column: 'bear-flex-col',
};

export const STACK_GAP_CLASSES: Record<StackSpacing, string> = {
  0: 'bear-gap-0',
  1: 'bear-gap-1',
  2: 'bear-gap-2',
  3: 'bear-gap-3',
  4: 'bear-gap-4',
  5: 'bear-gap-5',
  6: 'bear-gap-6',
  8: 'bear-gap-8',
};

export const STACK_ALIGN_CLASSES: Record<StackAlign, string> = {
  start: 'bear-items-start',
  center: 'bear-items-center',
  end: 'bear-items-end',
  stretch: 'bear-items-stretch',
  baseline: 'bear-items-baseline',
};

export const STACK_JUSTIFY_CLASSES: Record<StackJustify, string> = {
  start: 'bear-justify-start',
  center: 'bear-justify-center',
  end: 'bear-justify-end',
  between: 'bear-justify-between',
  around: 'bear-justify-around',
  evenly: 'bear-justify-evenly',
};
