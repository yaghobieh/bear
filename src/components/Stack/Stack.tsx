import { Children, Fragment, forwardRef } from 'react';
import { ONE } from '@const';
import { cn, resolveBearId, useBearId } from '@utils';
import type { StackProps } from './Stack.types';
import { COMPONENT_NAME_STACK, STACK_DEFAULT_DIRECTION, STACK_DEFAULT_SPACING } from './Stack.const';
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
  const lastIndex = items.length - ONE;

  return (
    <Box
      {...rest}
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      className={cn(
        'Bear-Stack',
        `Bear-Stack--${direction}`,
        `Bear-Stack--spacing-${spacing}`,
        align && `Bear-Stack--align-${align}`,
        justify && `Bear-Stack--justify-${justify}`,
        wrap && 'Bear-Stack--wrap',
        fullWidth && 'Bear-Stack--full',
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
