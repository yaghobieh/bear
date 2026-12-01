import { useEffect, useRef, type FC, type KeyboardEvent } from 'react';
import { KEY_ARROW_DOWN, KEY_ARROW_UP, KEY_ENTER, KEY_ESCAPE, KEY_SPACE } from '@const';
import type { MenubarDropdownProps } from '../../Menubar.types';
import {
  MENUBAR_ITEM_SELECTOR,
  MENUBAR_KEY_END,
  MENUBAR_KEY_HOME,
  MENUBAR_KEY_LEFT,
  MENUBAR_KEY_RIGHT,
  MENUBAR_ROOT_CLASS,
} from '../../Menubar.const';
import { Box } from '../../../Box';

export const MenubarDropdown: FC<MenubarDropdownProps> = (props) => {
  const { menuId, items, labelledBy, onSelect, onClose, onMove } = props;
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(MENUBAR_ITEM_SELECTOR)?.focus();
  }, []);

  const focusAt = (offset: number | 'first' | 'last') => {
    const nodes = Array.from(listRef.current?.querySelectorAll<HTMLElement>(MENUBAR_ITEM_SELECTOR) ?? []);
    if (nodes.length === 0) {
      return;
    }
    const current = nodes.indexOf(document.activeElement as HTMLElement);
    const index =
      offset === 'first' ? 0 : offset === 'last' ? nodes.length - 1 : (current + offset + nodes.length) % nodes.length;
    nodes[index].focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const actions: Record<string, () => void> = {
      [KEY_ARROW_DOWN]: () => focusAt(1),
      [KEY_ARROW_UP]: () => focusAt(-1),
      [MENUBAR_KEY_HOME]: () => focusAt('first'),
      [MENUBAR_KEY_END]: () => focusAt('last'),
      [MENUBAR_KEY_RIGHT]: () => onMove(1),
      [MENUBAR_KEY_LEFT]: () => onMove(-1),
      [KEY_ESCAPE]: onClose,
    };
    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  return (
    <Box
      ref={listRef}
      role="menu"
      id={`${menuId}-menu`}
      aria-labelledby={labelledBy}
      onKeyDown={handleKeyDown}
      className={`${MENUBAR_ROOT_CLASS}__dropdown`}
    >
      {items.map((item) =>
        item.separator ? (
          <Box key={item.id} role="separator" className={`${MENUBAR_ROOT_CLASS}__separator`} />
        ) : (
          <Box
            key={item.id}
            role="menuitem"
            tabIndex={-1}
            aria-disabled={item.disabled || undefined}
            onClick={() => !item.disabled && onSelect(item)}
            onKeyDown={(event) => {
              if (!item.disabled && (event.key === KEY_ENTER || event.key === KEY_SPACE)) {
                event.preventDefault();
                onSelect(item);
              }
            }}
            className={`${MENUBAR_ROOT_CLASS}__item`}
          >
            {item.label}
            {item.shortcut && (
              <Box as="span" className={`${MENUBAR_ROOT_CLASS}__shortcut`}>{item.shortcut}</Box>
            )}
          </Box>
        )
      )}
    </Box>
  );
};
