import type { Theme, ComponentsProps, ComponentsOverrides, ComponentsVariants } from '@mui/material';
import { StateLayer, getStateLayerColor } from '../utils/getStayeLayerColor';
interface TextFieldType {
  MuiTextField: {
    defaultProps?: ComponentsProps['MuiTextField'];
    styleOverrides?: ComponentsOverrides<Theme>['MuiTextField'];
    variants?: ComponentsVariants['MuiTextField'];
  };
}

export const getTextField = (theme: Theme): TextFieldType => {
  const { palette } = theme;
  return {
    MuiTextField: {
      styleOverrides: {
        root: {
          color: palette.onBackground.main,
          '& label.Mui-focused': {
            color: palette.primary.main
          },
          // palette.surfaceBright.main
          '& .MuiInputBase-root': {
            backgroundColor: getStateLayerColor(
              StateLayer.Hover,
              palette.surfaceBright.main,
              palette.surfaceBright.main
            ),
            color: getStateLayerColor(StateLayer.Hover, palette.onSurfaceVariant.main, palette.onSurface.main),
            '&.Mui-focused fieldset': {
              borderColor: palette.primary.main,
              borderWidth: '2px'
            }
            /*  '&:hover': {
              backgroundColor: getStateLayerColor(
                StateLayer.Hover,
                palette.surfaceContainerLow.main,
                palette.onSurface.main
              ),
              color: getStateLayerColor(StateLayer.Hover, palette.onSurfaceVariant.main, palette.onSurface.main)
            },
            '&:focus': {
              backgroundColor: getStateLayerColor(
                StateLayer.Focus,
                palette.surfaceContainerLow.main,
                palette.onSurface.main
              ),
              color: 'red'
            },
            '&:active': {
              backgroundColor: getStateLayerColor(
                StateLayer.Press,
                palette.surfaceContainerLow.main,
                palette.onSecondaryContainer.main
              ),
              color: 'red'
            },
            */
          },
          '& label': {
            fontSize: 14,
            lineHeight: 1.5
          }
        }
      }
    }
  };
};
