import { cloneElement, useEffect, useRef, type FC, type ReactElement, type Ref } from 'react';
import type { ClickAwayListenerProps } from './ClickAwayListener.types';
import {
  CLICK_AWAY_DEFAULT_MOUSE_EVENT,
  CLICK_AWAY_DEFAULT_TOUCH_EVENT,
} from './ClickAwayListener.const';

/** Calls `onClickAway` when a pointer lands outside its single child. */
export const ClickAwayListener: FC<ClickAwayListenerProps> = (props) => {
  const {
    children,
    onClickAway,
    mouseEvent = CLICK_AWAY_DEFAULT_MOUSE_EVENT,
    touchEvent = CLICK_AWAY_DEFAULT_TOUCH_EVENT,
    disabled = false,
  } = props;

  const nodeRef = useRef<HTMLElement | null>(null);
  const handlerRef = useRef(onClickAway);
  handlerRef.current = onClickAway;

  useEffect(() => {
    if (disabled) {
      return undefined;
    }
    const listener = (event: MouseEvent | TouchEvent) => {
      const node = nodeRef.current;
      if (!node || node.contains(event.target as Node)) {
        return;
      }
      handlerRef.current(event);
    };
    const names = [mouseEvent, touchEvent].filter((name): name is Exclude<typeof name, false> => name !== false);
    names.forEach((name) => document.addEventListener(name, listener as EventListener));
    return () => names.forEach((name) => document.removeEventListener(name, listener as EventListener));
  }, [disabled, mouseEvent, touchEvent]);

  const child = children as ReactElement<{ ref?: Ref<HTMLElement> }>;
  return cloneElement(child, { ref: nodeRef as Ref<HTMLElement> });
};
