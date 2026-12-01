import type { FC, KeyboardEvent } from 'react';
import { KEY_ENTER, KEY_SPACE, NEGATIVE_ONE } from '@const';
import type { MenubarItemRowProps } from '../../Menubar.types';
import { Box } from '../../../Box';
import { Typography } from '../../../Typography';

export const MenubarItemRow: FC<MenubarItemRowProps> = ({ item, onSelect }) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (item.disabled || (event.key !== KEY_ENTER && event.key !== KEY_SPACE)) {
      return;
    }
    event.preventDefault();
    onSelect(item);
  };

  return (
    <Box
      role="menuitem"
      tabIndex={NEGATIVE_ONE}
      aria-disabled={item.disabled || undefined}
      onClick={() => !item.disabled && onSelect(item)}
      onKeyDown={handleKeyDown}
      className="Bear-Menubar__item"
    >
      {item.label}
      {item.shortcut && (
        <Typography component="span" className="Bear-Menubar__shortcut">
          {item.shortcut}
        </Typography>
      )}
    </Box>
  );
};
