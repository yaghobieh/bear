import type { LabelSize, LabelTranslations } from './Label.types';

export const COMPONENT_NAME_LABEL = 'Label';
export const LABEL_ROOT_CLASS = 'Bear-Label';
export const LABEL_REQUIRED_SYMBOL = '*';

export const LABEL_DEFAULT_TRANSLATIONS: Required<LabelTranslations> = {
  required: 'required',
};

export const LABEL_SIZE_CLASSES: Record<LabelSize, string> = {
  sm: 'bear-text-xs',
  md: 'bear-text-sm',
  lg: 'bear-text-base',
};
