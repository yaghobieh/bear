import type { ToolbarOrientation, ToolbarVariant } from './Toolbar.types';

export const COMPONENT_NAME_TOOLBAR = 'Toolbar';
export const TOOLBAR_ROOT_CLASS = 'Bear-Toolbar';
export const TOOLBAR_ITEM_SELECTOR = 'button:not([disabled]), [role="button"]:not([aria-disabled="true"]), a[href], input:not([disabled]), select:not([disabled])';

export const TOOLBAR_ORIENTATION_CLASSES: Record<ToolbarOrientation, string> = {
  horizontal: '',
  vertical: '',
};

export const TOOLBAR_VARIANT_CLASSES: Record<ToolbarVariant, string> = {
  default: '',
  filled: 'Bear-Toolbar--filled',
  outline: 'Bear-Toolbar--outline',
};
