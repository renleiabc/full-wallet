import type { Theme, ComponentsProps, ComponentsOverrides, ComponentsVariants } from '@mui/material';
import { StateLayer, getStateLayerColor } from '../utils/getStayeLayerColor';
interface SelectType {
  MuiSelect: {
    defaultProps?: ComponentsProps['MuiSelect'];
    styleOverrides?: ComponentsOverrides<Theme>['MuiSelect'];
    variants?: ComponentsVariants['MuiSelect'];
  };
}

export const getSelect = (theme: Theme): SelectType => {
  const { palette } = theme;
  return {
    MuiSelect: {
      styleOverrides: {
        select: {
          // palette.surfaceBright.main
          backgroundColor: getStateLayerColor(StateLayer.Hover, palette.surfaceBright.main, palette.surfaceBright.main),
          color: getStateLayerColor(StateLayer.Hover, palette.onSurfaceVariant.main, palette.onSurface.main)
        }
      }
    }
  };
};
