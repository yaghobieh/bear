import { forwardRef, useRef, useState, type KeyboardEvent } from 'react';
import { KEY_ARROW_DOWN, KEY_ENTER, KEY_SPACE } from '@const';
import { useClickOutside } from '@hooks';
import { cn, resolveBearId, useBearId } from '@utils';
import type { MenubarItem, MenubarProps } from './Menubar.types';
import {
  COMPONENT_NAME_MENUBAR,
  MENUBAR_DEFAULT_LABEL,
  MENUBAR_KEY_END,
  MENUBAR_KEY_HOME,
  MENUBAR_KEY_LEFT,
  MENUBAR_KEY_RIGHT,
  MENUBAR_ROOT_CLASS,
} from './Menubar.const';
import { MenubarDropdown } from './components/MenubarDropdown';
import { Box } from '../Box';

export const Menubar = forwardRef<HTMLDivElement, MenubarProps>((props, ref) => {
  const {
    id,
    testId,
    menus,
    onSelect,
    className,
    'aria-label': ariaLabel = MENUBAR_DEFAULT_LABEL,
    ...rest
  } = props;

  const generatedId = useBearId(COMPONENT_NAME_MENUBAR);
  const domId = resolveBearId(id, generatedId);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  useClickOutside(rootRef as React.RefObject<HTMLDivElement>, () => setOpenIndex(null));

  const enabled = menus.map((menu, index) => (menu.disabled ? -1 : index)).filter((index) => index >= 0);

  const moveTo = (from: number, direction: 1 | -1, keepOpen: boolean) => {
    const position = enabled.indexOf(from);
    const target = enabled[(position + direction + enabled.length) % enabled.length];
    triggerRefs.current[target]?.focus();
    setOpenIndex(keepOpen ? target : null);
  };

  const handleTriggerKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const actions: Record<string, () => void> = {
      [MENUBAR_KEY_RIGHT]: () => moveTo(index, 1, openIndex !== null),
      [MENUBAR_KEY_LEFT]: () => moveTo(index, -1, openIndex !== null),
      [MENUBAR_KEY_HOME]: () => triggerRefs.current[enabled[0]]?.focus(),
      [MENUBAR_KEY_END]: () => triggerRefs.current[enabled[enabled.length - 1]]?.focus(),
      [KEY_ARROW_DOWN]: () => setOpenIndex(index),
      [KEY_ENTER]: () => setOpenIndex(index),
      [KEY_SPACE]: () => setOpenIndex(index),
    };
    const action = actions[event.key];
    if (action) {
      event.preventDefault();
      action();
    }
  };

  const select = (menuId: string) => (item: MenubarItem) => {
    item.onSelect?.();
    onSelect?.(menuId, item.id);
    setOpenIndex(null);
  };

  return (
    <Box
      {...rest}
      ref={(node) => {
        rootRef.current = node;
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          ref.current = node;
        }
      }}
      id={domId}
      role="menubar"
      aria-label={ariaLabel}
      data-testid={testId}
      className={cn(
        MENUBAR_ROOT_CLASS,
        className
      )}
    >
      {menus.map((menu, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${domId}-${menu.id}-trigger`;
        return (
          <Box key={menu.id} className={`${MENUBAR_ROOT_CLASS}__menu`}>
            <button
              ref={(node) => {
                triggerRefs.current[index] = node;
              }}
              id={triggerId}
              type="button"
              role="menuitem"
              aria-haspopup="menu"
              aria-expanded={isOpen}
              aria-controls={isOpen ? `${domId}-${menu.id}-menu` : undefined}
              disabled={menu.disabled}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              onMouseEnter={() => openIndex !== null && !menu.disabled && setOpenIndex(index)}
              onKeyDown={handleTriggerKeyDown(index)}
              className={cn(
                `${MENUBAR_ROOT_CLASS}__trigger`,
                isOpen && `${MENUBAR_ROOT_CLASS}__trigger--open`
              )}
            >
              {menu.label}
            </button>
            {isOpen && (
              <MenubarDropdown
                menuId={`${domId}-${menu.id}`}
                items={menu.items}
                labelledBy={triggerId}
                onSelect={select(menu.id)}
                onClose={() => {
                  setOpenIndex(null);
                  triggerRefs.current[index]?.focus();
                }}
                onMove={(direction) => moveTo(index, direction, true)}
              />
            )}
          </Box>
        );
      })}
    </Box>
  );
});

Menubar.displayName = 'Menubar';
