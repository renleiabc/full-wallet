import { DexType } from '@/dataType';
import util from '@/plugins/util';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  changeDexType,
  changeDrawer,
  dexTypeSlice,
  isBestSlice,
  isDrawerSlice,
  okxSwapSlice,
  oneinchSwapSlice
} from '@/store/swap';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import { Avatar, Box, Divider, Drawer, Stack, Typography } from '@mui/material';

const DexList = () => {
  const isDrawer = useAppSelector(isDrawerSlice);
  const okxSwap = useAppSelector(okxSwapSlice);
  const oneinchSwap = useAppSelector(oneinchSwapSlice);
  const isBest = useAppSelector(isBestSlice);
  const dexType = useAppSelector(dexTypeSlice);
  const dispatch = useAppDispatch();
  const handleToggleDrawer = (newOpen: boolean) => () => {
    dispatch(changeDrawer(newOpen));
  };
  const handleOpenRoute = (newOpen: boolean) => {
    console.log('🚀 ~ file: DexList.tsx:44 ~ handleOpenRoute ~ newOpen:', newOpen);
  };
  const handleSelectProvider = (dexType: DexType) => {
    dispatch(changeDexType(dexType));
  };
  const handleShowRouter = () => {};
  return (
    <Drawer anchor="right" open={isDrawer} onClose={handleToggleDrawer(false)}>
      <Box
        sx={{ width: 400, py: 2, px: 3 }}
        role="presentation"
        bgcolor={(theme) => theme.palette.surface.main}
        onKeyDown={handleToggleDrawer(false)}>
        <Typography variant="h6">Select provider</Typography>
        {okxSwap ? (
          <Box
            my={3}
            sx={{ cursor: 'pointer' }}
            border={dexType === 2 ? 2 : dexType === 0 && !isBest ? 2 : 1}
            borderColor={
              dexType === 2
                ? (theme) => theme.palette.onSecondaryContainer.main
                : dexType === 0 && !isBest
                  ? (theme) => theme.palette.onSecondaryContainer.main
                  : (theme) => theme.palette.surfaceContainerHighest.main
            }
            p={2}
            borderRadius={5}
            onClick={() => {
              handleSelectProvider(2);
            }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Avatar
                  src="https://static.coinall.ltd/cdn/web3/dex/onswap/okx.png"
                  sx={{ width: 20, height: 20 }}></Avatar>
                <Typography variant="body2" fontWeight={'bolder'} mx={1}>
                  OKX DEX
                </Typography>
              </Stack>
              {!isBest ? (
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
                /*    <Typography
                  variant="body2"
                  fontSize={10}
                  bgcolor={(theme) => theme.palette.error.light}
                  color={(theme) => theme.palette.onError.main}
                  px={1}
                  py={0.5}
                  borderRadius={2}
                  mx={1}>
                  0.22 %
                </Typography> */
              )}
            </Stack>
            <Stack direction="row" alignItems="center" mb={1}>
              <Typography variant="body1" fontSize={20} fontWeight={'bolder'} component="span">
                {util.formatFixed(
                  okxSwap[0].routerResult.toTokenAmount,
                  Number(okxSwap[0].routerResult.toToken.decimal)
                )}
              </Typography>
              <Typography variant="body1" fontSize={20} fontWeight={'bolder'} component="span" ml={1}>
                {okxSwap[0].routerResult.toToken.tokenSymbol}
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" mb={2}>
              <Typography variant="body2">≈</Typography>
              <Typography variant="body2" mx={0.5}>
                $ 0.45
              </Typography>
              <Typography variant="body2">(after network fee)</Typography>
            </Stack>
            <Divider sx={{ my: 2, borderColor: (theme) => theme.palette.surfaceContainerHighest.main }} />
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="body2">Est network fee</Typography>
              <Typography variant="body2">$ 55.96</Typography>
            </Stack>
            <Stack direction="row" justifyContent="space-between" alignItems="center">
              <Typography variant="body2">Route</Typography>
              <Typography variant="body2" onClick={() => handleOpenRoute(true)}>
                <NavigateNextIcon
                  sx={{ fontSize: 15, cursor: 'pointer' }}
                  color="action"
                  onClick={handleShowRouter}></NavigateNextIcon>
              </Typography>
            </Stack>
          </Box>
        ) : (
          ''
        )}
        {oneinchSwap ? (
          <Box
            my={3}
            sx={{ cursor: 'pointer' }}
            border={dexType === 1 ? 2 : dexType === 0 && isBest ? 2 : 1}
            borderColor={
              dexType === 1
                ? (theme) => theme.palette.onSecondaryContainer.main
                : dexType === 0 && isBest
                  ? (theme) => theme.palette.onSecondaryContainer.main
                  : (theme) => theme.palette.surfaceContainerHighest.main
            }
            p={2}
            borderRadius={5}
            onClick={() => {
              handleSelectProvider(1);
            }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Avatar
                  src="https://static.coinall.ltd/cdn/web3/dex/onswap/1inch.png"
                  sx={{ width: 20, height: 20 }}></Avatar>
                <Typography variant="body2" fontWeight={'bolder'} mx={1}>
                  1inch
                </Typography>
              </Stack>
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
                /*   <Typography
                  variant="body2"
                  fontSize={10}
                  bgcolor={(theme) => theme.palette.error.light}
                  color={(theme) => theme.palette.onError.main}
                  px={1}
                  py={0.5}
                  borderRadius={2}
                  mx={1}>0.22 %</Typography> */
              )}
            </Stack>
            <Stack direction="row" alignItems="center" mb={1}>
              <Typography variant="body1" fontSize={20} fontWeight={'bolder'} component="span">
                {util.formatFixed(oneinchSwap.dstAmount, Number(oneinchSwap.dstToken.decimals))}
              </Typography>
              <Typography variant="body1" fontSize={20} fontWeight={'bolder'} component="span" ml={1}>
                {oneinchSwap.dstToken.symbol}
              </Typography>
            </Stack>
            <Stack direction="row" alignItems="center" mb={2}>
              <Typography variant="body2">≈</Typography>
              <Typography variant="body2" mx={0.5}>
                $ 0.45
              </Typography>
              <Typography variant="body2">(after network fee)</Typography>
            </Stack>
            <Divider sx={{ my: 2, borderColor: (theme) => theme.palette.surfaceContainerHighest.main }} />
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="body2">Est network fee</Typography>
              <Typography variant="body2">$ 55.96</Typography>
            </Stack>
          </Box>
        ) : (
          ''
        )}
      </Box>
    </Drawer>
  );
};
export default DexList;
