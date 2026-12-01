import type { FC } from 'react';
import type { TreemapCellTextProps } from './Chart.types';
import { Box } from '../Box';

export const TreemapCellText: FC<TreemapCellTextProps> = ({ node, visible, showValue }) => {
  if (!visible) {
    return null;
  }
  return (
    <Box>
      <Box className="Bear-Chart__treemap-label">{node.label}</Box>
      {showValue && <Box className="Bear-Chart__treemap-value">{node.value}</Box>}
    </Box>
  );
};
