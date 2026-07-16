import util from '@/plugins/util';
import { useAppDispatch } from '@/store/hooks';
import { changeDrawer } from '@/store/swap';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import SyncAltIcon from '@mui/icons-material/SyncAlt';
import { Avatar, Box, Stack, Typography } from '@mui/material';
import { memo, useState } from 'react';
const DexItem = ({
  logoUrl,
  fromTokenSymbol,
  isBest,
  name,
  toTokenSymbol,
  minAmount,
  tokenUnit,
  slippage
}: {
  logoUrl: string;
  isBest: boolean;
  name: string;
  fromTokenSymbol: string;
  toTokenSymbol: string;
  minAmount: string;
  tokenUnit: string;
  slippage: string;
}) => {
  const dispatch = useAppDispatch();
  const [isSwitch, setIsSwitch] = useState(true);
  const handleSwapSwitch = () => {
    setIsSwitch(!isSwitch);
  };
  const handleToggleDrawer = (newOpen: boolean) => () => {
    console.log('🚀 ~ file: DexItem.tsx:31 ~ newOpen:', newOpen);
    dispatch(changeDrawer(newOpen));
  };

  return (
    <>
      <Box my={3} border={1} borderColor={(theme) => theme.palette.surfaceContainerHighest.main} p={2} borderRadius={5}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2" /* color={(theme) => theme.palette.surfaceContainerHighest.main} */>
            Provider
          </Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            <Avatar src={logoUrl} sx={{ width: 20, height: 20 }}></Avatar>
            <Typography variant="body2" mx={1}>
              {name}
            </Typography>
            {isBest ? (
              <Typography
                variant="body2"
                fontSize={10}
                bgcolor={(theme) => theme.palette.success.light}
                color={(theme) => theme.palette.onSuccess.main}
                px={1}
                py={0.5}
                borderRadius={2}
                mx={1}>
                Best
              </Typography>
            ) : (
              ''
            )}
            <NavigateNextIcon
              sx={{ fontSize: 15, cursor: 'pointer' }}
              color="action"
              onClick={handleToggleDrawer(true)}
            />
          </Stack>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2">Rate</Typography>
          <Stack direction="row" justifyContent="space-between" alignItems="center">
            {isSwitch ? (
              <>
                <Typography variant="body2">1 {fromTokenSymbol}</Typography>
                <Typography variant="body2" mx={0.5}>
                  ≈
                </Typography>
                <Typography variant="body2">
                  {util.format(util.formatDecimalPlaces(tokenUnit, 6))} {toTokenSymbol}
                </Typography>
              </>
            ) : (
              <>
                <Typography variant="body2">1 {toTokenSymbol}</Typography>
                <Typography variant="body2" mx={0.5}>
                  ≈
                </Typography>
                <Typography variant="body2">
                  {util.format(util.formatDecimalPlaces(util.div(1, tokenUnit), 6))} {fromTokenSymbol}
                </Typography>
              </>
            )}
            <SyncAltIcon
              sx={{ fontSize: 15, cursor: 'pointer', ml: 1 }}
              color="action"
              onClick={handleSwapSwitch}></SyncAltIcon>
          </Stack>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2">Est network fee</Typography>
          <Typography variant="body2">$ 55.96</Typography>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2">Slippage</Typography>
          <Typography variant="body2">{slippage} %</Typography>
        </Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="body2">Minimum received</Typography>
          <Typography variant="body2">
            {util.format(minAmount)} {toTokenSymbol}
          </Typography>
        </Stack>
      </Box>
    </>
  );
};
export default memo(DexItem);
