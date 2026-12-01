import { useEffect, useRef, type FC, type KeyboardEvent } from 'react';
import {
  KEY_ARROW_DOWN,
  KEY_ARROW_LEFT,
  KEY_ARROW_RIGHT,
  KEY_ARROW_UP,
  KEY_END,
  KEY_ESCAPE,
  KEY_HOME,
  NEGATIVE_ONE,
  ONE,
  ZERO,
} from '@const';
import type { MenubarDropdownProps, MenubarFocusTarget, MenubarItem } from '../../Menubar.types';
import { MENUBAR_ITEM_SELECTOR } from '../../Menubar.const';
import { Box } from '../../../Box';
import { MenubarItemRow } from './MenubarItemRow';

const renderRow = (item: MenubarItem, onSelect: (item: MenubarItem) => void) => {
  const rowByKind = {
    separator: <Box key={item.id} role="separator" className="Bear-Menubar__separator" />,
    item: <MenubarItemRow key={item.id} item={item} onSelect={onSelect} />,
  };
  return rowByKind[item.separator ? 'separator' : 'item'];
};

export const MenubarDropdown: FC<MenubarDropdownProps> = (props) => {
  const { menuId, items, labelledBy, onSelect, onClose, onMove } = props;
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>(MENUBAR_ITEM_SELECTOR)?.focus();
  }, []);

  const focusAt = (target: MenubarFocusTarget) => {
    const nodes = Array.from(listRef.current?.querySelectorAll<HTMLElement>(MENUBAR_ITEM_SELECTOR) ?? []);
    if (nodes.length === ZERO) {
      return;
    }
    const current = nodes.indexOf(document.activeElement as HTMLElement);
    const wrapped = (current + Number(target) + nodes.length) % nodes.length;
    const indexByTarget: Record<string, number> = { first: ZERO, last: nodes.length + NEGATIVE_ONE };
    nodes[indexByTarget[String(target)] ?? wrapped].focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const actions: Record<string, () => void> = {
      [KEY_ARROW_DOWN]: () => focusAt(ONE),
      [KEY_ARROW_UP]: () => focusAt(NEGATIVE_ONE),
      [KEY_HOME]: () => focusAt('first'),
      [KEY_END]: () => focusAt('last'),
      [KEY_ARROW_RIGHT]: () => onMove(ONE),
      [KEY_ARROW_LEFT]: () => onMove(NEGATIVE_ONE),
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
      className="Bear-Menubar__dropdown"
    >
      {items.map((item) => renderRow(item, onSelect))}
    </Box>
  );
};
