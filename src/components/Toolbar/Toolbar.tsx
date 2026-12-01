import { forwardRef, type KeyboardEvent } from 'react';
import {
  KEY_ARROW_DOWN,
  KEY_ARROW_LEFT,
  KEY_ARROW_RIGHT,
  KEY_ARROW_UP,
  KEY_END,
  KEY_HOME,
  NEGATIVE_ONE,
  ONE,
  ZERO,
} from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { ToolbarProps } from './Toolbar.types';
import { COMPONENT_NAME_TOOLBAR, TOOLBAR_ITEM_SELECTOR } from './Toolbar.const';
import { Box } from '../Box';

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
    if (current === NEGATIVE_ONE || items.length === ZERO) {
      return;
    }
    const targets: Record<string, number> = {
      [nextKey]: (current + ONE) % items.length,
      [prevKey]: (current + NEGATIVE_ONE + items.length) % items.length,
      [KEY_HOME]: ZERO,
      [KEY_END]: items.length + NEGATIVE_ONE,
    };
    const index = targets[event.key];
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
      className={cn('Bear-Toolbar', `Bear-Toolbar--${orientation}`, variant !== 'default' && `Bear-Toolbar--${variant}`, className)}
    >
      {children}
    </Box>
  );
});

Toolbar.displayName = 'Toolbar';
