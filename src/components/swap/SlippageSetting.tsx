import util from '@/plugins/util';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import { Box, Container, IconButton, Popover, Stack, TextField, Tooltip, Typography } from '@mui/material';
import { ChangeEvent, memo, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SlippageSetting = ({ changeSlippage }: { changeSlippage: (_point: string) => void }) => {
  const { t } = useTranslation();
  const [point, setPoint] = useState('0.5');
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const popoverId = open ? 'simple-popover' : undefined;
  const handleOpenPopovper = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const idOpen = useMemo(() => {
    return {
      id: anchorEl ? 'simple-popover-address' : undefined,
      open: Boolean(anchorEl)
    };
  }, [anchorEl]);
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const handlePoint = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0 && Number(value) <= 100) {
      console.log(Number(util.formatDecimalPlaces(value, 2)));
      setPoint(util.formatDecimalPlaces(value, 2));
      changeSlippage(value);
    }
  };
  return (
    <Box>
      <Stack direction="row" alignItems="center">
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="body2">{t('swap.slippage')}:</Typography>
          <Box width={50} display="flex">
            <Typography variant="body2" sx={{ ml: 1 }}>
              {Number(point) || 0.01}
            </Typography>
            <Typography variant="body2" ml={0.5}>
              %
            </Typography>
          </Box>
        </Stack>
        <Tooltip title={t('swap.setting')} sx={{ ml: 1 }}>
          <IconButton onClick={handleOpenPopovper} aria-describedby={popoverId}>
            <ArrowDropDownIcon sx={{ fontSize: 30 }} />
          </IconButton>
        </Tooltip>
      </Stack>
      <Popover
        id={idOpen.id}
        open={idOpen.open}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}>
        <Container sx={{ p: 2 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Typography variant="body2" sx={{ flexShrink: 0, mr: 1 }}>
              {t('swap.receive')}:
            </Typography>
            <TextField
              id="outlined-number"
              type="number"
              size="small"
              value={point}
              onChange={handlePoint}
              InputLabelProps={{
                shrink: true
              }}
            />
            <Typography variant="body2" sx={{ ml: 1 }}>
              %
            </Typography>
          </Stack>
        </Container>
      </Popover>
    </Box>
  );
};

export default memo(SlippageSetting);
