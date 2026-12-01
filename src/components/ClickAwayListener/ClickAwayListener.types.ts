import type { ReactElement } from 'react';

export type ClickAwayEventName = 'mousedown' | 'mouseup' | 'click' | 'touchstart' | 'touchend';

export interface ClickAwayListenerProps {
  testId?: string;
  /** One element. Clicks outside it call `onClickAway`. */
  children: ReactElement;
  onClickAway: (event: MouseEvent | TouchEvent) => void;
  mouseEvent?: ClickAwayEventName | false;
  touchEvent?: ClickAwayEventName | false;
  disabled?: boolean;
}
