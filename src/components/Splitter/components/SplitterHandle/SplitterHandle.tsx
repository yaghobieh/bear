import type { FC, KeyboardEvent } from 'react';
import { cn } from '@utils';
import type { SplitterHandleProps } from '../../Splitter.types';
import { SPLITTER_KEY_STEP, SPLITTER_KEY_STEP_LARGE, SPLITTER_ROOT_CLASS } from '../../Splitter.const';
import { Box } from '../../../Box';

const KEY_HOME = 'Home';
const KEY_END = 'End';

export const SplitterHandle: FC<SplitterHandleProps> = (props) => {
  const { testId, orientation, label, value, min, max, onPointerDown, onNudge, onSnap } = props;
  const isHorizontal = orientation === 'horizontal';
  const forward = isHorizontal ? 'ArrowRight' : 'ArrowDown';
  const backward = isHorizontal ? 'ArrowLeft' : 'ArrowUp';

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? SPLITTER_KEY_STEP_LARGE : SPLITTER_KEY_STEP;
    if (event.key === forward) {
      onNudge(step);
    } else if (event.key === backward) {
      onNudge(-step);
    } else if (event.key === KEY_HOME) {
      onSnap('min');
    } else if (event.key === KEY_END) {
      onSnap('max');
    } else {
      return;
    }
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
      className={cn(
        `${SPLITTER_ROOT_CLASS}__handle`,
        `${SPLITTER_ROOT_CLASS}__handle--${orientation}`
      )}
    />
  );
};
