import { Children, Fragment, forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import type { StackProps } from './Stack.types';
import {
  COMPONENT_NAME_STACK,
  STACK_ALIGN_CLASSES,
  STACK_DEFAULT_DIRECTION,
  STACK_DEFAULT_SPACING,
  STACK_DIRECTION_CLASSES,
  STACK_GAP_CLASSES,
  STACK_JUSTIFY_CLASSES,
  STACK_ROOT_CLASS,
} from './Stack.const';
import { Box } from '../Box';

export const Stack = forwardRef<HTMLDivElement, StackProps>((props, ref) => {
  const {
    id,
    testId,
    children,
    direction = STACK_DEFAULT_DIRECTION,
    spacing = STACK_DEFAULT_SPACING,
    align,
    justify,
    wrap = false,
    divider,
    fullWidth = false,
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_STACK);
  const items = Children.toArray(children);
  const lastIndex = items.length - 1;

  return (
    <Box
      {...rest}
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn(
        STACK_ROOT_CLASS,
        `${STACK_ROOT_CLASS}--${direction}`,
        'bear-flex',
        STACK_DIRECTION_CLASSES[direction],
        STACK_GAP_CLASSES[spacing],
        align && STACK_ALIGN_CLASSES[align],
        justify && STACK_JUSTIFY_CLASSES[justify],
        wrap && 'bear-flex-wrap',
        fullWidth && 'bear-w-full',
        className
      )}
    >
      {items.map((child, index) => (
        <Fragment key={index}>
          {child}
          {divider && index < lastIndex ? divider : null}
        </Fragment>
      ))}
    </Box>
  );
});

Stack.displayName = 'Stack';
