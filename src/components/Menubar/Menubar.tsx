import { forwardRef, useRef, useState, type KeyboardEvent } from 'react';
import {
  KEY_ARROW_DOWN,
  KEY_ARROW_LEFT,
  KEY_ARROW_RIGHT,
  KEY_END,
  KEY_ENTER,
  KEY_HOME,
  KEY_SPACE,
  NEGATIVE_ONE,
  ONE,
  ZERO,
} from '@const';
import { useClickOutside } from '@hooks';
import { cn, resolveBearId, useBearId } from '@utils';
import type { MenubarDirection, MenubarItem, MenubarProps } from './Menubar.types';
import {
  COMPONENT_NAME_MENUBAR,
  MENUBAR_DEFAULT_LABEL,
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

  const hasOpenMenu = openIndex !== null;

  const enabled = menus.map((menu, index) => (menu.disabled ? NEGATIVE_ONE : index)).filter((index) => index >= ZERO);

  const moveTo = (from: number, direction: MenubarDirection, keepOpen: boolean) => {
    const position = enabled.indexOf(from);
    const target = enabled[(position + direction + enabled.length) % enabled.length];
    triggerRefs.current[target]?.focus();
    setOpenIndex(keepOpen ? target : null);
  };

  const handleTriggerKeyDown = (index: number) => (event: KeyboardEvent<HTMLButtonElement>) => {
    const actions: Record<string, () => void> = {
      [KEY_ARROW_RIGHT]: () => moveTo(index, ONE, hasOpenMenu),
      [KEY_ARROW_LEFT]: () => moveTo(index, NEGATIVE_ONE, hasOpenMenu),
      [KEY_HOME]: () => triggerRefs.current[enabled[ZERO]]?.focus(),
      [KEY_END]: () => triggerRefs.current[enabled[enabled.length + NEGATIVE_ONE]]?.focus(),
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
      className={cn('Bear-Menubar', className)}
    >
      {menus.map((menu, index) => {
        const isOpen = openIndex === index;
        const triggerId = `${domId}-${menu.id}-trigger`;
        return (
          <Box key={menu.id} className="Bear-Menubar__menu">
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
              onMouseEnter={() => hasOpenMenu && !menu.disabled && setOpenIndex(index)}
              onKeyDown={handleTriggerKeyDown(index)}
              className={cn('Bear-Menubar__trigger', isOpen && 'Bear-Menubar__trigger--open')}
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
