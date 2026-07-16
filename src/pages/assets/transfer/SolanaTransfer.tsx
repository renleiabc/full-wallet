import LoadMask from '@/components/loading/LoadMask';
import { HelperType, SignTxParam, SolAccountInfo, SolFee, SolInfo } from '@/dataType';
import { useAddressNotes, useCurrent, useTokenInfo, useWalletCurrent, useWalletInfo } from '@/hooks';
import { handleGetSolAccountInfo, handleGetSolanaGasFees, handleTxSend } from '@/plugins/request/api';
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
import MutiContext from '../componments/MutiContext';

export const Component = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { mutiDetails, tokenId, chainId, multiId, name } = useContext(MutiContext);
  const walletCurrent = useWalletCurrent();
  console.log('🚀 ~ file: TronTransfer.tsx:35 ~ Component ~ walletCurrent:', walletCurrent);
  const walletInfo = useWalletInfo(name);
  console.log('🚀 ~ file: TronTransfer.tsx:39 ~ Component ~ walletInfo:', walletInfo);
  const { addAddress, addressNotes } = useAddressNotes(name);
  console.log('🚀 ~ file: TronTransfer.tsx:41 ~ Component ~ addressNotes:', addressNotes);
  const current = useCurrent();
  console.log('🚀 ~ file: TronTransfer.tsx:38 ~ Component ~ current:', current);
  const tokenInfo = useTokenInfo(mutiDetails, tokenId);
  console.log('🚀 ~ file: TronTransfer.tsx:40 ~ Component ~ tokenInfo:', tokenInfo);
  const [isNext, setIsNext] = useState(true);
  const [toAddress, setToAddress] = useState('');
  const [accountHelper, setAccountHelper] = useState<HelperType | null>(null);
  const [amount, setAmount] = useState('');
  const [amountHelper, setAmountHelper] = useState<HelperType | null>(null);
  const [addressAnchorEl, setAddressAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [gasParams, setGasParams] = useState<SolFee | null>(null);
  const [accountInfo, setAccountInfo] = useState<SolAccountInfo | null>(null);
  const handleVerifyAccount = useCallback(
    async (value: string) => {
      const str = value.trim();
      const boo = await walletInfo!.wallet.validAddress({ address: value });
      console.log('🚀 ~ file: TronTransfer.tsx:59 ~ boo:', boo);
      console.log(boo.isValid);
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('assets.input'),
          boo: true
        };
        setAccountHelper(helperData);
        return false;
      } else if (!boo.isValid) {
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
    [t, walletInfo]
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
      } else if (!tokenInfo!.tokenAddress && !util.greaterThanZero(value, gasParams!.rent)) {
        const helperData: HelperType = {
          text: t('assets.minAmount', { num: gasParams?.rent, tokenSymbol: tokenInfo?.symbol }),
          boo: true
        };
        setAmountHelper(helperData);
        return false;
      } else if (util.greaterThanZero(value, tokenInfo!.amount)) {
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
    [tokenInfo, gasParams, t]
  );
  const handleChangeAmount = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setAmount(util.formatDecimalPlaces(value, tokenInfo!.decimals));
      handleVerifyAmount(value);
    }
  };
  const handleOpenAddressNote = (event: MouseEvent<HTMLButtonElement>) => {
    setAddressAnchorEl(event.currentTarget);
  };
  const handleAddressNoteClose = () => {
    setAddressAnchorEl(null);
  };
  const handleBarClose = () => {
    setIsOpen(false);
  };
  const handleTronGas = useCallback(async () => {
    if (walletInfo && toAddress) {
      const solanaInfo: SolInfo = {
        chainId,
        solTxInfo: {
          fromAddress: walletInfo.address,
          toAddress: toAddress
        }
      };
      if (tokenInfo!.tokenAddress) {
        solanaInfo.solTxInfo.tokenAddress = tokenInfo!.tokenAddress;
      }
      const res = await handleGetSolanaGasFees(solanaInfo);
      console.log('🚀 ~ file: TronTransfer.tsx:127 ~ handleTronGas ~ res:', res);
      setGasParams(res);
    }
  }, [chainId, toAddress, tokenInfo, walletInfo]);
  useEffect(() => {
    handleTronGas();
  }, [handleTronGas]);
  const handleSolAccountInfo = useCallback(async () => {
    if (tokenInfo && tokenInfo.tokenAddress) {
      const res = await handleGetSolAccountInfo(tokenInfo!.tokenAddress);
      console.log('🚀 ~ file: SolanaTransfer.tsx:162 ~ handleSolAccountInfo ~ res:', res);
      setAccountInfo(res);
    }
  }, [tokenInfo]);
  useEffect(() => {
    handleSolAccountInfo();
  }, [handleSolAccountInfo]);
  const handleNext = async () => {
    if (walletInfo) {
      const isAccount = await handleVerifyAccount(toAddress);
      const isAmount = handleVerifyAmount(amount);
      if (isAccount && isAmount) {
        setIsNext(false);
      }
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    if (walletInfo && tokenInfo && gasParams) {
      const dataParams: any = {
        type: 'transfer',
        payer: walletInfo.address,
        blockHash: gasParams.recentBlockHash,
        from: walletInfo.address,
        to: toAddress,
        amount: util.parseUnits(amount, tokenInfo!.decimals), // 1 Sol = 1000000000
        needPriorityFee: false
      };
      if (tokenInfo.tokenAddress) {
        dataParams.createAssociatedAddress = gasParams.isNewAccount;
        dataParams.type = 'tokenTransfer';
        dataParams.decimal = tokenInfo.decimals;
        dataParams.mint = tokenInfo!.tokenAddress;
        dataParams.token2022 = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb' === accountInfo!.value.owner;
      }
      const params: SignTxParam = {
        privateKey: walletInfo.privateKey,
        data: dataParams
      };
      console.log('🚀 ~ file: SolanaTransfer.tsx:184 ~ handleSubmit ~ params:', params);
      const sendTx = await walletInfo.wallet.signTransaction(params);
      console.log('🚀 ~ file: SolanaTransfer.tsx:186 ~ handleSubmit ~ sendTx:', sendTx);
      const res = await handleTxSend({
        walletId: current!.walletId,
        chainId,
        tokenId,
        txData: sendTx
      });
      console.log('🚀 ~ file: TronTransfer.tsx:189 ~ handleSubmit ~ res:', res);
      setIsOpen(true);
      if (res.code === 0) {
        setIsNext(true);
        setMessage(t('nav.dosuccess'));
        setSeverity('success');
        addAddress(toAddress);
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
    setLoading(false);
  };
  const handleMaximum = () => {
    if (tokenInfo) {
      setAmount(tokenInfo!.amount);
    }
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
                  {tokenInfo.tokenEcosystem === 1 ? (
                    <Avatar src="/logo-big.png" sx={{ width: 50, height: 50 }}>
                      <ImageIcon fontSize="small" />
                    </Avatar>
                  ) : (
                    <>
                      {tokenInfo.logoUrl ? (
                        <Avatar src={tokenInfo.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                      ) : (
                        <Avatar sx={{ width: 50, height: 50 }}>
                          <ImageIcon fontSize="small" />
                        </Avatar>
                      )}
                    </>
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
              <Button sx={{ ml: 2, width: '15%' }} onClick={handleMaximum}>
                {t('assets.maximum')}
              </Button>
            </Box>
            {gasParams ? (
              <Stack>
                <Typography variant="body1" mb={1}>
                  {t('assets.networkFee')}
                </Typography>
                <Typography variant="body1" mb={2}>
                  {gasParams.fee} SOL
                </Typography>
              </Stack>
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
                  {gasParams.fee} SOL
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
Component.displayName = 'SolanaTransferPage';
