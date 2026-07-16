import { SegwitType, TokenBalanceDetail, WalletItem } from '@/dataType';
import { segwitTypeOptions } from '@/plugins/chain/chainAll';
import { handleWalletInfo, handleWalletType } from '@/plugins/chain/wallet';
import util from '@/plugins/util';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Alert, AppBar, Box, Fab, IconButton, Snackbar, Stack, Tab, Tabs, Typography, useTheme } from '@mui/material';
import { QRCodeCanvas } from 'qrcode.react';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate } from 'react-router-dom';
import SwipeableViews from 'react-swipeable-views';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}
function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <Box
      width="100%"
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </Box>
  );
}
function a11yProps(value: number) {
  return {
    id: `coin-tab-${value}`,
    'aria-controls': `coin-tabpanel-${value}`
  };
}
const SwapCode = ({ tokenInfo, multiId }: { tokenInfo: TokenBalanceDetail; multiId: number }) => {
  console.log('🚀 ~ file: SwapCode.tsx:12 ~ SwapCode ~ tokenInfo:', tokenInfo);
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const [tabValue, setTabValue] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [qrValue, setQrValue] = useState('');
  const [address, setAddress] = useState('');
  const [segwitType, setSegwitType] = useState('legacy');
  const handleGenerateWallet = useCallback(async () => {
    const currentUrl = window.location.protocol + '//' + window.location.host;
    console.log('🚀 ~ file: Receive.tsx:33 ~ Component ~ currentUrl:', currentUrl);
    if (tokenInfo.chainName === 'Bitcoin') {
      const walletCurrent = util.getCache('walletCurrent') as WalletItem;
      const segwitObj = segwitTypeOptions.find((item: SegwitType) => item.enumValue === tabValue);
      if (walletCurrent) {
        const walletInfo = await handleWalletInfo(
          tokenInfo.chainName,
          walletCurrent.index,
          walletCurrent.mnemonic,
          segwitObj!.value
        );
        console.log('walletInfo:', walletInfo);
        setSegwitType(segwitObj!.value);
        setAddress(walletInfo!.address);
        setQrValue(() => {
          return `${currentUrl}/address=${walletInfo?.address}`;
        });
      }
    } else {
      setAddress(tokenInfo.address);
      setQrValue(() => {
        return `${currentUrl}/address=${tokenInfo.address}`;
      });
    }
  }, [tabValue, tokenInfo.address, tokenInfo.chainName]);
  const handleCheckTransfer = (params: TokenBalanceDetail) => {
    console.log('🚀 ~ file: SwapCode.tsx:77 ~ handleCheckTransfer ~ params:', params);
    const { chainName, chainId, tokenId } = params;
    const pathName = util.clearEmpty(chainName);
    console.log('🚀 ~ file: SwapCode.tsx:79 ~ handleCheckTransfer ~ pathName:', pathName);
    const wallet = handleWalletType(pathName);
    console.log('🚀 ~ file: SwapCode.tsx:80 ~ handleCheckTransfer ~ wallet:', wallet);
    let path = `/assets/details/transfer/${pathName}/${chainId}/${tokenId}`;
    console.log(wallet!.network);
    if (wallet) {
      switch (wallet.network) {
        case 'BTC':
          path = `/assets/details/bitcointransfer/${pathName}/${chainId}/${tokenId}`;
          break;
        case 'ETH':
          path = `/assets/details/ethtransfer/${pathName}/${chainId}/${tokenId}`;
          break;
        case 'TRX':
          path = `/assets/details/trontransfer/${pathName}/${chainId}/${tokenId}`;
          break;
        case 'SOL':
          path = `/assets/details/solanatransfer/${pathName}/${chainId}/${tokenId}`;
          break;
        case 'TON':
          path = `/assets/details/tontransfer/${pathName}/${chainId}/${tokenId}`;
          break;
        default:
          path = `/assets/details/transfer/${pathName}/${chainId}/${tokenId}`;
          break;
      }
      return path; // tb1pcwsywzxmdgz58syfzaf8nzuhxkadsh6r7f4dsrxl69ttmjfj68ws9mr9fu
    } else {
      return path;
    }
  };
  const handleTransfer = () => {
    const path = handleCheckTransfer(tokenInfo);
    console.log('🚀 ~ file: SwapCode.tsx:104 ~ handleTransfer ~ path:', path);
    if (multiId) {
      if (tokenInfo.chainName === 'Bitcoin') {
        navigate({
          pathname: path,
          search: `?${createSearchParams({
            query: encodeURIComponent(
              JSON.stringify({
                multiId: multiId,
                segwitType
              })
            )
          })}`
        });
      } else {
        navigate({
          pathname: path,
          search: `?${createSearchParams({
            query: encodeURIComponent(
              JSON.stringify({
                multiId: multiId
              })
            )
          })}`
        });
      }
    } else {
      if (tokenInfo.chainName === 'Bitcoin') {
        navigate({
          pathname: path,
          search: `?${createSearchParams({
            query: encodeURIComponent(
              JSON.stringify({
                segwitType
              })
            )
          })}`
        });
      } else {
        navigate({
          pathname: path
        });
      }
    }
  };
  const handleSwap = () => {
    const { chainName, chainId, tokenId } = tokenInfo;
    if (multiId) {
      navigate({
        pathname: `/assets/details/swap/${chainName}/${chainId}/${tokenId}`,
        search: `?${createSearchParams({
          query: encodeURIComponent(
            JSON.stringify({
              multiId: multiId
            })
          )
        })}`
      });
    } else {
      navigate({ pathname: `/assets/details/swap/${chainName}/${chainId}/${tokenId}` });
    }
  };
  const handleSnackbarClose = () => {
    setIsOpen(false);
  };
  useEffect(() => {
    handleGenerateWallet();
  }, [handleGenerateWallet]);
  useEffect(() => {
    setTabValue(0);
  }, [tokenInfo.name]);
  const handleChangeTabs = (_event: React.SyntheticEvent, newValue: number) => {
    console.log('🚀 ~ file: SwapCode.tsx:139 ~ handleChangeTabs ~ _event:', _event);
    console.log('🚀 ~ file: SwapCode.tsx:139 ~ handleChangeTabs ~ newValue:', newValue);
    setTabValue(newValue);
  };
  const handleChangeIndex = (value: number) => {
    console.log('🚀 ~ file: SwapCode.tsx:142 ~ handleChangeIndex ~ value:', value);
    setTabValue(value);
  };
  return (
    <Box>
      <Typography mb={3} fontWeight="bold" textAlign="center">
        {t('assets.receive')}
      </Typography>
      {tokenInfo.name === 'Bitcoin' ? (
        <>
          <Box>
            <AppBar position="static">
              <Tabs
                value={tabValue}
                onChange={handleChangeTabs}
                indicatorColor="secondary"
                textColor="inherit"
                variant="fullWidth"
                aria-label="full width tabs assets"
                sx={{
                  '& .MuiTab-root': {
                    textTransform: 'capitalize'
                  }
                }}>
                {segwitTypeOptions.map((item: SegwitType) => {
                  return (
                    <Tab label={item.label} {...a11yProps(item.enumValue)} key={item.value} value={item.enumValue} />
                  );
                })}
              </Tabs>
            </AppBar>
            <Box width="100%">
              <SwipeableViews
                axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
                index={tabValue}
                onChangeIndex={handleChangeIndex}>
                {segwitTypeOptions.map((item: SegwitType) => {
                  return (
                    <TabPanel value={tabValue} key={item.value} index={item.enumValue} dir={theme.direction}>
                      <Box>
                        <Stack direction="row" justifyContent="center" alignItems="center" mb={3}>
                          <Box>
                            <QRCodeCanvas
                              id="qrCode"
                              value={qrValue}
                              size={128}
                              imageSettings={{
                                excavate: true,
                                src: '/logo-128.png',
                                width: 30,
                                height: 30
                              }}
                            />
                          </Box>
                        </Stack>
                        <Stack direction="row" justifyContent="center" alignItems="center" mb={3}>
                          <Typography textAlign="center">{address}</Typography>
                          <IconButton
                            aria-label="ContentCopyIcon"
                            onClick={() => {
                              setIsOpen(true);
                              util.copyToClipboard(address);
                            }}
                            size="small">
                            <ContentCopyIcon fontSize="small" />
                          </IconButton>
                        </Stack>
                        <Stack direction="row" justifyContent="center" flexWrap="wrap">
                          <Fab
                            color="primary"
                            variant="extended"
                            sx={{ px: 2, mx: 5 }}
                            onClick={handleTransfer}
                            disabled={util.comparedTo(0, tokenInfo.amount)}>
                            {t('assets.transfer')}
                          </Fab>
                          <Fab
                            color="primary"
                            variant="extended"
                            sx={{ px: 2, mx: 5 }}
                            onClick={handleSwap}
                            disabled={util.comparedTo(0, tokenInfo.amount)}>
                            {t('assets.swap')}
                          </Fab>
                        </Stack>
                      </Box>
                    </TabPanel>
                  );
                })}
              </SwipeableViews>
            </Box>
          </Box>
        </>
      ) : (
        <>
          <Stack direction="row" justifyContent="center" alignItems="center" mb={3}>
            <Box>
              <QRCodeCanvas
                id="qrCode"
                value={qrValue}
                size={128}
                imageSettings={{
                  excavate: true,
                  src: '/logo-128.png',
                  width: 30,
                  height: 30
                }}
              />
            </Box>
          </Stack>
          <Stack direction="row" justifyContent="center" alignItems="center" mb={3}>
            <Typography textAlign="center">{tokenInfo.address}</Typography>
            <IconButton
              aria-label="ContentCopyIcon"
              onClick={() => {
                setIsOpen(true);
                util.copyToClipboard(address);
              }}
              size="small">
              <ContentCopyIcon fontSize="small" />
            </IconButton>
          </Stack>
          <Stack direction="row" justifyContent="center" flexWrap="wrap">
            <Fab
              color="primary"
              variant="extended"
              sx={{ px: 2, mx: 5 }}
              disabled={util.comparedTo(0, tokenInfo.amount)}
              onClick={handleTransfer}>
              {t('assets.transfer')}
            </Fab>
            <Fab
              color="primary"
              variant="extended"
              sx={{ px: 2, mx: 5 }}
              onClick={handleSwap}
              disabled={util.comparedTo(0, tokenInfo.amount)}>
              {t('assets.swap')}
            </Fab>
          </Stack>
        </>
      )}
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={isOpen}
        onClose={handleSnackbarClose}
        autoHideDuration={2000}>
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          {t('login.cody')}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SwapCode;
