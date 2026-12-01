import type { FC, KeyboardEvent } from 'react';
import {
  KEY_ARROW_DOWN,
  KEY_ARROW_LEFT,
  KEY_ARROW_RIGHT,
  KEY_ARROW_UP,
  KEY_END,
  KEY_HOME,
  ONE,
} from '@const';
import { cn } from '@utils';
import type { SplitterHandleProps } from '../../Splitter.types';
import { SPLITTER_KEY_STEP_LARGE } from '../../Splitter.const';
import { Box } from '../../../Box';

export const SplitterHandle: FC<SplitterHandleProps> = (props) => {
  const { testId, orientation, label, value, min, max, onPointerDown, onNudge, onSnap } = props;
  const isHorizontal = orientation === 'horizontal';
  const forwardKey = isHorizontal ? KEY_ARROW_RIGHT : KEY_ARROW_DOWN;
  const backwardKey = isHorizontal ? KEY_ARROW_LEFT : KEY_ARROW_UP;

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? SPLITTER_KEY_STEP_LARGE : ONE;
    const actions: Record<string, () => void> = {
      [forwardKey]: () => onNudge(step),
      [backwardKey]: () => onNudge(-step),
      [KEY_HOME]: () => onSnap('min'),
      [KEY_END]: () => onSnap('max'),
    };
    const action = actions[event.key];
    if (!action) {
      return;
    }
    action();
    event.preventDefault();
  };

  return (
    <Box
      role="separator"
      tabIndex={0}
      aria-label={label}
      aria-orientation={isHorizontal ? 'vertical' : 'horizontal'}
      aria-valuenow={Math.round(value)}
      aria-valuemin={Math.round(min)}
      aria-valuemax={Math.round(max)}
      data-testid={testId}
      onPointerDown={onPointerDown}
      onKeyDown={handleKeyDown}
      className={cn('Bear-Splitter__handle', `Bear-Splitter__handle--${orientation}`)}
    />
  );
};
