import type { HTMLAttributes, ReactNode } from 'react';

export interface MenubarItem {
  id: string;
  label: ReactNode;
  disabled?: boolean;
  /** Shortcut hint shown at the end of the row. */
  shortcut?: string;
  /** Draw a divider instead of an item. */
  separator?: boolean;
  onSelect?: () => void;
}

export interface MenubarMenu {
  id: string;
  label: ReactNode;
  disabled?: boolean;
  items: MenubarItem[];
}

export interface MenubarProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onSelect'> {
  id?: string;
  testId?: string;
  menus: MenubarMenu[];
  /** Called with the menu id and item id for every selection. */
  onSelect?: (menuId: string, itemId: string) => void;
  'aria-label'?: string;
}

export interface MenubarDropdownProps {
  menuId: string;
  items: MenubarItem[];
  labelledBy: string;
  onSelect: (item: MenubarItem) => void;
  onClose: () => void;
  onMove: (direction: MenubarDirection) => void;
}

export type MenubarDirection = 1 | -1;

export type MenubarFocusTarget = number | 'first' | 'last';

export interface MenubarItemRowProps {
  item: MenubarItem;
  onSelect: (item: MenubarItem) => void;
}
