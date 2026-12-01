import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { LabelProps } from './Label.types';
import {
  COMPONENT_NAME_LABEL,
  LABEL_DEFAULT_TRANSLATIONS,
  LABEL_REQUIRED_SYMBOL,
} from './Label.const';

export const Label = forwardRef<HTMLLabelElement, LabelProps>((props, ref) => {
  const {
    id,
    testId,
    children,
    required = false,
    disabled = false,
    size = 'md',
    requiredIndicator,
    translations,
    className,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_LABEL);
  const requiredLabel = translations?.required ?? LABEL_DEFAULT_TRANSLATIONS.required;

  return (
    <label
      {...rest}
      ref={ref}
      id={resolveBearId(id, generatedId)}
      data-testid={testId}
      data-disabled={disabled || undefined}
      className={cn(
        'Bear-Label',
        `Bear-Label--${size}`,
        disabled && 'Bear-Label--disabled',
        className
      )}
    >
      {children}
      {required && (
        <Box
          as="span"
          className="Bear-Label__required"
          aria-hidden="true"
        >
          {requiredIndicator ?? LABEL_REQUIRED_SYMBOL}
        </Box>
      )}
      {required && <Box as="span" className="Bear-Label__sr">{requiredLabel}</Box>}
    </label>
  );
});

Label.displayName = 'Label';
