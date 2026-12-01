import { forwardRef } from 'react';
import { cn, resolveBearId, useBearId } from '@utils';
import { Box } from '../Box';
import type { LabelProps } from './Label.types';
import {
  COMPONENT_NAME_LABEL,
  LABEL_DEFAULT_TRANSLATIONS,
  LABEL_REQUIRED_SYMBOL,
  LABEL_ROOT_CLASS,
  LABEL_SIZE_CLASSES,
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
        LABEL_ROOT_CLASS,
                LABEL_SIZE_CLASSES[size],
        disabled && `${LABEL_ROOT_CLASS}--disabled`,
        className
      )}
    >
      {children}
      {required && (
        <Box
          as="span"
          className={`${LABEL_ROOT_CLASS}__required`}
          aria-hidden="true"
        >
          {requiredIndicator ?? LABEL_REQUIRED_SYMBOL}
        </Box>
      )}
      {required && <Box as="span" className="bear-sr-only">{requiredLabel}</Box>}
    </label>
  );
});

Label.displayName = 'Label';
