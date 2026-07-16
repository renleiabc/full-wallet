import ChainContext from '@/components/drawer/ChainContext';
import LoadMask from '@/components/loading/LoadMask';
import { AccountItem, ChainType, HelperType, UnspentData, UnspentItem } from '@/dataType';
import { useTokenInfo, useWalletInfo } from '@/hooks';
import { handleWalletInfo } from '@/plugins/chain/wallet';
import { handleTxSend, handleTxUnspent } from '@/plugins/request/api';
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
import { ChangeEvent, MouseEvent, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate, useSearchParams } from 'react-router-dom';
import AddressNote from '../componments/AddressNote';
import BitCoinFee from '../componments/BitCoinFee';
import MutiContext from '../componments/MutiContext';

export const Component = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');
  const { mutiDetails, tokenId, chainId, multiId, name } = useContext(MutiContext);
  const walletInfo = useWalletInfo(name);
  const tokenInfo = useTokenInfo(mutiDetails, tokenId);
  const [isNext, setIsNext] = useState(true);
  const [selectAnchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [utxos, setUtxos] = useState<UnspentData | null>(null);
  const [toAddress, setToAddress] = useState('');
  const { chainList } = useContext(ChainContext);
  const [networkHelper, setNetworkHelper] = useState<HelperType | null>(null);
  const [accountHelper, setAccountHelper] = useState<HelperType | null>(null);
  const [amount, setAmount] = useState('');
  const [sendTx, setSendTx] = useState('');
  const [amountHelper, setAmountHelper] = useState<HelperType | null>(null);
  const [addressAnchorEl, setAddressAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feePerB, setFeePerB] = useState(0);
  const [price, setPrice] = useState(0);
  const [segwitType, setSegwitType] = useState('');
  const handleGenerateWallet = useCallback(async () => {
    const currentUrl = window.location.protocol + '//' + window.location.host;
    console.log('🚀 ~ file: Receive.tsx:33 ~ Component ~ currentUrl:', currentUrl);
    const currentAccount = util.getCache('current') as AccountItem;
    const obj = JSON.parse(decodeURIComponent(query!));
    if (currentAccount && tokenInfo) {
      const wallet = await handleWalletInfo(
        tokenInfo.name,
        currentAccount.index,
        currentAccount.mnemonic,
        obj!.segwitType
      );
      setSegwitType(obj.segwitType);
      const data = await handleTxUnspent({
        chainId,
        walletId: currentAccount.walletId,
        address: wallet!.address
      });
      setUtxos(data);
    }
  }, [chainId, query, tokenInfo]);
  const chainInfo = useMemo(() => {
    if (chainList) {
      const obj = chainList.find((item: ChainType) => item.chainId === chainId);
      return obj;
    }
    return null;
  }, [chainId, chainList]);
  console.log('🚀 ~ file: transfer.tsx:54 ~ chainInfo ~ chainInfo:', chainInfo);
  const handleVerifyAccount = useCallback(
    async (value: string) => {
      const str = value.trim();
      if (walletInfo) {
        if (str.length <= 0) {
          const helperData: HelperType = {
            text: t('assets.input'),
            boo: true
          };
          setAccountHelper(helperData);
          return false;
        } else if (!walletInfo.wallet.validAddress({ address: value })) {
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
      } else if (util.comparedTo(value, utxos!.balance)) {
        const helperData: HelperType = {
          text: t('assets.maxAmount', { num: utxos!.balance, tokenSymbol: 'BTC' }),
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
    [utxos, t]
  );
  const handleChangeAmount = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setAmount(util.formatDecimalPlaces(value, 8));
      handleVerifyAmount(value);
    }
  };
  const handleSelectPopover = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleSelectClose = () => {
    setAnchorEl(null);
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
  const handleNext = async () => {
    try {
      const isAccount = await handleVerifyAccount(toAddress);
      const isAmount = handleVerifyAmount(amount);
      const isFeePerB = handleVerifyNetworkGee(feePerB);
      if (isAccount && isAmount && isFeePerB && utxos) {
        setIsNext(false);
        const inputs = utxos.list.map((item: UnspentItem) => {
          return {
            txId: item.txid,
            vOut: item.index,
            amount: item.value,
            address: walletInfo!.address
          };
        });
        console.log(amount);
        const btcTxParams = {
          inputs,
          outputs: [
            {
              address: toAddress,
              amount: util.parseUnits(amount, tokenInfo!.decimals)
            }
          ],
          address: walletInfo!.address,
          feePerB
        };
        const signParams = {
          privateKey: walletInfo!.privateKey,
          data: btcTxParams
        };
        const tx = await walletInfo!.wallet.signTransaction(signParams);
        console.log('🚀 ~ file: BitcoinTransfer.tsx:209 ~ handleNext ~ tx:', tx);
        setSendTx(tx);
      }
    } catch (error) {
      console.log('🚀 ~ file: BitcoinTransfer.tsx:216 ~ handleNext ~ error:', error);
    }
  };
  const handleSubmit = async () => {
    setLoading(true);
    if (utxos) {
      const currentAccount = util.getCache('current') as AccountItem;
      const params = {
        walletId: currentAccount.walletId,
        chainId,
        tokenId: tokenId!,
        txData: JSON.stringify({
          maxFeeRate: `${util.formatUnits(util.times(feePerB, 1024), tokenInfo!.decimals)}`,
          data: sendTx
        })
      };
      const res = await handleTxSend(params);
      console.log('🚀 ~ file: Transfer.tsx:87 ~ handleNext ~ res:', res);
      setIsOpen(true);
      if (res.code === 0) {
        setIsNext(true);
        setMessage(t('nav.dosuccess'));
        setSeverity('success');
        if (multiId) {
          navigate({
            pathname: `/assets/details/${util.clearEmpty(tokenInfo!.name)}/${chainId}/${tokenId}`,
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
            pathname: `/assets/details/${util.clearEmpty(tokenInfo!.name)}/${chainId}/${tokenId}`,
            search: `?${createSearchParams({
              query: encodeURIComponent(
                JSON.stringify({
                  segwitType
                })
              )
            })}`
          });
        }
      } else {
        setMessage(res.message);
        setSeverity('error');
      }
    }
    setLoading(false);
  };
  useEffect(() => {
    handleGenerateWallet();
  }, [handleGenerateWallet]);
  const handleVerifyNetworkGee = useCallback(
    (params: number) => {
      console.log('🚀 ~ file: Transfer.tsx:166 ~ Component ~ params:', params);
      if (params <= 0) {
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
    },
    [t]
  );
  const handleResetParams = (params: { gasRate: number; price: number }) => {
    console.log('🚀 ~ file: BitcoinTransfer.tsx:291 ~ handleResetParams ~ params:', params);
    setAnchorEl(null);
    setFeePerB(params.gasRate);
    setPrice(params.price);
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
                    {utxos ? util.formatFixed(utxos.balance, 8) : '0'}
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
              {feePerB ? (
                <Typography mb={5} variant="body2">
                  {t('assets.rates')}: {feePerB} sat/b
                </Typography>
              ) : (
                ''
              )}
            </Box>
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
            {/*  {currentAccount ? (
              <Stack>
                <Typography variant="body1" mb={1}>
                  {t('login.name')}
                </Typography>
                <Typography variant="body1">{currentAccount.name}</Typography>
              </Stack>
            ) : (
              ''
            )} */}
            {walletInfo ? (
              <>
                <Stack>
                  <Typography variant="body1" mb={1}>
                    {t('assets.from')}
                  </Typography>
                  <Typography variant="body1">{walletInfo.address}</Typography>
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
            {sendTx ? (
              <Typography mb={5} variant="body1">
                {util.formatFixed(util.times(feePerB, sendTx.length / 2), tokenInfo!.decimals)} ≈ $
                {util.times(util.formatFixed(util.times(feePerB, sendTx.length / 2), tokenInfo!.decimals), price)}
              </Typography>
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
      <BitCoinFee
        selectAnchorEl={selectAnchorEl}
        chainId={chainId}
        close={handleSelectClose}
        resetParams={handleResetParams}></BitCoinFee>
      <AddressNote
        getAccount={handleGetAccount}
        name={name}
        addressAnchorEl={addressAnchorEl}
        close={handleAddressNoteClose}></AddressNote>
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
Component.displayName = 'BitcoinTransferPage';
