import { forwardRef, type KeyboardEvent } from 'react';
import { KEY_ARROW_DOWN, KEY_ARROW_UP } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { ToolbarProps } from './Toolbar.types';
import {
  COMPONENT_NAME_TOOLBAR,
  TOOLBAR_ITEM_SELECTOR,
  TOOLBAR_ORIENTATION_CLASSES,
  TOOLBAR_ROOT_CLASS,
  TOOLBAR_VARIANT_CLASSES,
} from './Toolbar.const';
import { Box } from '../Box';

const KEY_ARROW_LEFT = 'ArrowLeft';
const KEY_ARROW_RIGHT = 'ArrowRight';
const KEY_HOME = 'Home';
const KEY_END = 'End';

export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>((props, ref) => {
  const {
    id,
    testId,
    children,
    orientation = 'horizontal',
    variant = 'default',
    className,
    onKeyDown,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_TOOLBAR);
  const isVertical = orientation === 'vertical';
  const nextKey = isVertical ? KEY_ARROW_DOWN : KEY_ARROW_RIGHT;
  const prevKey = isVertical ? KEY_ARROW_UP : KEY_ARROW_LEFT;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event);
    const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(TOOLBAR_ITEM_SELECTOR));
    const current = items.indexOf(document.activeElement as HTMLElement);
    if (current === -1 || items.length === 0) {
      return;
    }
    const target: Record<string, number> = {
      [nextKey]: (current + 1) % items.length,
      [prevKey]: (current - 1 + items.length) % items.length,
      [KEY_HOME]: 0,
      [KEY_END]: items.length - 1,
    };
    const index = target[event.key];
    if (index === undefined) {
      return;
    }
    event.preventDefault();
    items[index].focus();
  };

  return (
    <Box
      {...rest}
      ref={ref}
      id={resolveBearId(id, generatedId)}
      role="toolbar"
      aria-orientation={orientation}
      data-testid={testId}
      onKeyDown={handleKeyDown}
      className={cn(
        TOOLBAR_ROOT_CLASS,
        `${TOOLBAR_ROOT_CLASS}--${orientation}`,
        TOOLBAR_ORIENTATION_CLASSES[orientation],
        TOOLBAR_VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </Box>
  );
});

Toolbar.displayName = 'Toolbar';
