import LoadMask from '@/components/loading/LoadMask';
import { AccountItem, EthTxParams, GasInfo, GasInfoParams, GasParams, HelperType } from '@/dataType';
import { useTokenInfo, useWalletCurrent, useWalletInfo } from '@/hooks';
import { handleGasInfo, handleTxSend } from '@/plugins/request/api';
import util from '@/plugins/util';
import ImageIcon from '@mui/icons-material/Image';
import {
  Alert,
  Avatar,
  Box,
  Button,
  Divider,
  FormControl,
  FormHelperText,
  InputAdornment,
  InputLabel,
  OutlinedInput,
  Snackbar,
  Stack,
  Typography
} from '@mui/material';
import { ChangeEvent, MouseEvent, useCallback, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate } from 'react-router-dom';
import AddressNote from '../componments/AddressNote';
import EvmFee from '../componments/EvmFee';
import MutiContext from '../componments/MutiContext';

export const Component = () => {
  const navigate = useNavigate();
  const { mutiDetails, tokenId, name, chainId, multiId } = useContext(MutiContext);
  const walletCurrent = useWalletCurrent();
  const walletInfo = useWalletInfo(name);
  const tokenInfo = useTokenInfo(mutiDetails, tokenId);
  const { t } = useTranslation();
  console.log('🚀 ~ file: Transfer.tsx:29 ~ Component ~ walletCurrent:', walletCurrent);
  const [toAddress, setToAddress] = useState('');
  const [accountHelper, setAccountHelper] = useState<HelperType | null>(null);
  const [amount, setAmount] = useState('');
  const [amountHelper, setAmountHelper] = useState<HelperType | null>(null);
  const [isNext, setIsNext] = useState(true);
  const [selectAnchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [gasParams, setGasParams] = useState<GasParams | null>(null);
  const [networkHelper, setNetworkHelper] = useState<HelperType | null>(null);
  const [addressAnchorEl, setAddressAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gasInfo, setGasInfo] = useState<GasInfo>({
    gasLimit: 21000,
    maxFeePerGas: '',
    maxPriorityFeePerGas: '',
    symbol: 'ETH',
    nonce: 0
  });
  const handleGetGasLimit = useCallback(async () => {
    if (tokenInfo) {
      const params: GasInfoParams = {
        chainId,
        from: tokenInfo.address,
        to: toAddress
      };
      if (tokenInfo.tokenAddress) {
        params.data = util.contractData(toAddress, util.parseUnits(amount, tokenInfo.decimals));
        console.log('🚀 ~ file: Transfer.tsx:74 ~ handleGetGasLimit ~  params.data:', params.data);
        params.to = tokenInfo.tokenAddress;
        //  params.value = '0x0';
      } else {
        // const info = await walletInfo;
        //  params.value = info!.wallet.convert2HexString(util.parseUnits(amount, tokenInfo.decimals));
        params.value = util.parseUnits(amount, tokenInfo.decimals);
        params.to = toAddress;
        // params.data = '0x0';
      }
      const res = await handleGasInfo(params);
      console.log(res);
      if (res) {
        setGasInfo(res);
      } else {
        setGasInfo({
          gasLimit: 21000,
          maxFeePerGas: '',
          maxPriorityFeePerGas: '',
          symbol: 'ETH',
          nonce: 0
        });
      }
    }
  }, [amount, chainId, toAddress, tokenInfo]);
  const handleGetwalletInfo = useCallback(
    async (value: string) => {
      try {
        if (walletInfo) {
          const result = await walletInfo!.wallet.validAddress({
            address: value
          });
          return result.isValid;
        } else {
          return false;
        }
      } catch (error) {
        return false;
      }
    },
    [walletInfo]
  );
  const handleVerifyAccount = useCallback(
    async (value: string) => {
      const str = value.trim();
      const boo = await handleGetwalletInfo(value);
      console.log('🚀 ~ file: Transfer.tsx:69 ~ boo:', boo);
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('assets.input'),
          boo: true
        };
        setAccountHelper(helperData);
        return false;
      } else if (!boo) {
        const helperData: HelperType = {
          text: t('assets.error'),
          boo: true
        };
        setAccountHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setAccountHelper(helperData);
        return true;
      }
    },
    [handleGetwalletInfo, t]
  );
  const handleChangeAccount = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setToAddress(value);
    handleVerifyAccount(value);
  };
  const handleVerifyAmount = useCallback(
    (value: string) => {
      if (Number(value) <= 0) {
        const helperData: HelperType = {
          text: t('assets.maxZero'),
          boo: true
        };
        setAmountHelper(helperData);
        return false;
      } else if (util.comparedTo(value, tokenInfo!.amount)) {
        const helperData: HelperType = {
          text: t('assets.maxAmount', { num: tokenInfo?.amount, tokenSymbol: tokenInfo?.symbol }),
          boo: true
        };
        setAmountHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setAmountHelper(helperData);
        return true;
      }
    },
    [tokenInfo, t]
  );
  const handleChangeAmount = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setAmount(util.formatDecimalPlaces(value, tokenInfo!.decimals));
      handleVerifyAmount(value);
    }
  };
  const handleVerifyNetworkGee = useCallback(
    (params: GasParams | null) => {
      console.log('🚀 ~ file: Transfer.tsx:166 ~ Component ~ params:', params);
      if (params) {
        if (!params.maxFeePerGas) {
          const helperData: HelperType = {
            text: t('assets.checkNetworkFee'),
            boo: true
          };
          setNetworkHelper(helperData);
          return false;
        } else if (!params.maxPriorityFeePerGas) {
          const helperData: HelperType = {
            text: t('assets.checkNetworkFee'),
            boo: true
          };
          setNetworkHelper(helperData);
          return false;
        } else {
          const helperData: HelperType = {
            text: '',
            boo: false
          };
          setNetworkHelper(helperData);
          return true;
        }
      } else {
        const helperData: HelperType = {
          text: t('assets.checkNetworkFee'),
          boo: true
        };
        setNetworkHelper(helperData);
        return false;
      }
    },
    [t]
  );
  const handleNext = async () => {
    const isAccount = await handleVerifyAccount(toAddress);
    const isAmount = handleVerifyAmount(amount);
    const boo = handleVerifyNetworkGee(gasParams);
    if (isAccount && isAmount && boo) {
      setIsNext(false);
    }
  };
  const handleSelectPopover = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleSelectClose = () => {
    setAnchorEl(null);
    handleGetGasLimit();
  };
  const handleOpenAddressNote = (event: MouseEvent<HTMLButtonElement>) => {
    setAddressAnchorEl(event.currentTarget);
  };
  const handleAddressNoteClose = () => {
    setAddressAnchorEl(null);
  };
  useEffect(() => {
    handleGetGasLimit();
  }, [handleGetGasLimit]);
  const handleResetParams = (params: GasParams) => {
    console.log('🚀 ~ file: Transfer.tsx:217 ~ handleResetParams ~ params:', params);
    setGasParams(params);
    handleVerifyNetworkGee(params);
    setAnchorEl(null);
  };
  const handleBarClose = () => {
    setIsOpen(false);
  };
  const handleSubmit = async () => {
    setLoading(true);
    await handleGetGasLimit();
    if (gasParams && gasParams) {
      if (walletInfo) {
        const params: EthTxParams = {
          data: {
            chainId: chainId,
            type: 2, // EIP-1559; Type 2
            to: toAddress,
            value: util.parseUnits(amount, tokenInfo!.decimals),
            nonce: gasInfo.nonce,
            gasLimit: gasParams.gasLimit,
            //  gasLimit: 50000,
            maxPriorityFeePerGas: util.parseUnits(gasParams.maxPriorityFeePerGas, 9),
            maxFeePerGas: util.parseUnits(gasParams.maxFeePerGas, 9)
          },
          privateKey: walletInfo.privateKey as string
        };
        if (tokenInfo && tokenInfo.tokenAddress) {
          //  params.data.data = util.parseUnits(amount, tokenInfo!.decimals);
          params.data.contractAddress = tokenInfo.tokenAddress;
        }
        console.log('🚀 ~ file: Transfer.tsx:259 ~ handleSubmit ~ params:', params);
        const sendTx = await walletInfo.wallet.signTransaction(params);
        console.log('🚀 ~ file: Transfer.tsx:84 ~ handleNext ~ sendTx:', sendTx);
        const currentAccount = util.getCache('current') as AccountItem;
        const res = await handleTxSend({ walletId: currentAccount.walletId, chainId, tokenId, txData: sendTx });
        console.log('🚀 ~ file: Transfer.tsx:87 ~ handleNext ~ res:', res);
        setIsOpen(true);
        if (res.code === 0) {
          setIsNext(true);
          setMessage(t('nav.dosuccess'));
          setSeverity('success');
          if (multiId) {
            navigate({
              pathname: `/assets/details/${util.clearEmpty(tokenInfo!.chainName)}/${chainId}/${tokenId}`,
              search: `?${createSearchParams({
                query: encodeURIComponent(
                  JSON.stringify({
                    multiId: multiId
                  })
                )
              })}`
            });
          } else {
            navigate({
              pathname: `/assets/details/${util.clearEmpty(tokenInfo!.chainName)}/${chainId}/${tokenId}`
            });
          }
        } else {
          setMessage(res.message);
          setSeverity('error');
        }
      }
    }
    setLoading(false);
  };
  const handleGetAccount = (toAddress: string) => {
    setToAddress(toAddress);
    setAddressAnchorEl(null);
  };
  return (
    <Box>
      <Typography variant="h5" mb={5}>
        {t('user.issue')}
      </Typography>
      {isNext ? (
        <Box display="flex" justifyContent="center">
          <Box sx={{ width: { md: '40%', sm: '100%' } }}>
            {tokenInfo ? (
              <Box textAlign="center">
                <Typography variant="body1" mb={1}>
                  {tokenInfo.chainName}
                </Typography>
                <Stack direction="row" alignItems="center" justifyContent="center" mb={1}>
                  {tokenInfo.logoUrl ? (
                    <Avatar src={tokenInfo.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                  ) : (
                    <Avatar sx={{ width: 50, height: 50 }}>
                      <ImageIcon fontSize="small" />
                    </Avatar>
                  )}
                </Stack>
                <Stack direction="row" alignItems="center" justifyContent="center">
                  <Typography variant="body1" mb={2}>
                    {t('assets.has')}:
                  </Typography>
                  <Typography variant="body1" mb={2} mx={1}>
                    {tokenInfo.amount}
                  </Typography>
                  <Typography variant="body1" mb={2}>
                    {tokenInfo.symbol}
                  </Typography>
                </Stack>
              </Box>
            ) : (
              ''
            )}
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <FormControl sx={{ flex: 1 }}>
                <InputLabel
                  variant="outlined"
                  htmlFor="outlined-adornment-address"
                  required
                  sx={{ fontSize: 16 }}
                  error={accountHelper ? accountHelper.boo : false}>
                  {t('assets.recipient')}
                </InputLabel>
                <OutlinedInput
                  fullWidth
                  placeholder={t('assets.recipient')}
                  size="small"
                  autoComplete="off"
                  value={toAddress}
                  id="outlined-adornment-address"
                  onChange={handleChangeAccount}
                  startAdornment={<InputAdornment position="start"></InputAdornment>}
                  sx={{
                    paddingRight: 0
                  }}
                  label={t('assets.recipient')}
                  error={accountHelper ? accountHelper.boo : false}
                />
                <FormHelperText error={true}>{accountHelper ? accountHelper.text : ''}</FormHelperText>
              </FormControl>
              <Button variant="outlined" sx={{ ml: 2, width: '15%' }} onClick={handleOpenAddressNote}>
                {t('assets.addressBox')}
              </Button>
            </Box>
            <Box sx={{ mb: 2, display: 'flex', justifyContent: 'space-between' }}>
              <FormControl sx={{ flex: 1 }}>
                <InputLabel htmlFor="outlined-adornment-count" required error={amountHelper ? amountHelper.boo : false}>
                  {t('assets.count')}
                </InputLabel>
                <OutlinedInput
                  sx={{ flex: 1, width: 'auto' }}
                  id="outlined-adornment-count"
                  placeholder={t('assets.send')}
                  type="InputNumber"
                  autoComplete="off"
                  size="small"
                  fullWidth
                  value={amount}
                  onChange={handleChangeAmount}
                  startAdornment={<InputAdornment position="start"></InputAdornment>}
                  label={t('assets.count')}
                  error={amountHelper ? amountHelper.boo : false}
                />
                <FormHelperText error={true}>{amountHelper ? amountHelper.text : ''}</FormHelperText>
              </FormControl>
              <Button sx={{ ml: 2, width: '15%' }}>{t('assets.maximum')}</Button>
            </Box>
            <Box mb={1}>
              <Stack mb={0.5} direction="row" alignItems="center">
                <Typography>{t('assets.networkFee')}</Typography>
                <Button variant="outlined" sx={{ ml: 2 }} onClick={handleSelectPopover}>
                  {t('assets.check')}
                </Button>
              </Stack>
              {networkHelper ? (
                <FormHelperText error={networkHelper.boo} sx={{ ml: 2 }}>
                  {networkHelper ? networkHelper.text : ''}
                </FormHelperText>
              ) : (
                ''
              )}
            </Box>
            {gasParams ? (
              <Typography mb={5}>
                {gasParams.gasShow.value} {gasInfo.symbol} ≈ $ {gasParams.gasShow.money}
              </Typography>
            ) : (
              ''
            )}

            <Stack direction="row" justifyContent="space-around">
              <Button variant="filled" onClick={handleNext}>
                {t('login.next')}
              </Button>
            </Stack>
          </Box>
        </Box>
      ) : (
        <Box display="flex" justifyContent="center">
          <Box sx={{ width: { md: '40%', sm: '100%' } }}>
            {walletCurrent ? (
              <Stack>
                <Typography variant="body1" mb={1}>
                  {t('login.name')}
                </Typography>
                <Typography variant="body1">{walletCurrent.name}</Typography>
              </Stack>
            ) : (
              ''
            )}
            {tokenInfo ? (
              <>
                <Stack>
                  <Typography variant="body1" mb={1}>
                    {t('assets.from')}
                  </Typography>
                  <Typography variant="body1">{tokenInfo.address}</Typography>
                </Stack>
                <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
                <Stack>
                  <Typography variant="body1" mb={1}>
                    {t('assets.recipient')}
                  </Typography>
                  <Typography variant="body1">{toAddress}</Typography>
                </Stack>
                <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
              </>
            ) : (
              ''
            )}
            {amount ? (
              <>
                <Typography variant="body1" mb={1}>
                  {t('assets.count')}
                </Typography>
                <Stack direction="row">
                  <Typography variant="body1">{amount}</Typography>
                  <Typography variant="body1" ml={1}>
                    {tokenInfo!.symbol}
                  </Typography>
                </Stack>
                <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
              </>
            ) : (
              ''
            )}
            {gasParams ? (
              <Stack>
                <Typography variant="body1" mb={1}>
                  {t('assets.networkFee')}
                </Typography>
                <Typography variant="body1" mb={2}>
                  {gasParams.gasShow.value} {gasInfo.symbol} ≈ $ {gasParams.gasShow.money}
                </Typography>
              </Stack>
            ) : (
              ''
            )}
            <Stack direction="row" justifyContent="space-around">
              <Button variant="filled" onClick={handleSubmit}>
                {t('assets.submit')}
              </Button>
            </Stack>
          </Box>
        </Box>
      )}
      <EvmFee
        selectAnchorEl={selectAnchorEl}
        gasInfo={gasInfo}
        chainId={chainId}
        close={handleSelectClose}
        resetParams={handleResetParams}></EvmFee>
      <AddressNote
        addressAnchorEl={addressAnchorEl}
        close={handleAddressNoteClose}
        getAccount={handleGetAccount}
        name={name}></AddressNote>
      <Snackbar
        open={isOpen}
        autoHideDuration={3000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity={severity as any} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
      <LoadMask loading={loading}></LoadMask>
    </Box>
  );
};
Component.displayName = 'EthTransfer';
