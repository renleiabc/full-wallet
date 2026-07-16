import ChainContext from '@/components/drawer/ChainContext';
import LoadMask from '@/components/loading/LoadMask';
import { ChainType, HelperType, TokenManageInfo, TokenManageList } from '@/dataType';
import ethers from '@/plugins/chain/ethers';
import {
  handleTokenManageList,
  handleWalletAddToken,
  handleWalletHideToken,
  handleWalletShowToken
} from '@/plugins/request/api';
import util from '@/plugins/util';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ImageIcon from '@mui/icons-material/Image';
import type { SelectChangeEvent } from '@mui/material';
import {
  Alert,
  Avatar,
  Badge,
  Box,
  Button,
  FormControl,
  FormControlLabel,
  InputLabel,
  ListItemText,
  MenuItem,
  Popover,
  Select,
  Snackbar,
  Stack,
  Switch,
  TextField,
  Typography
} from '@mui/material';
import { ChangeEvent, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const TokenManage = ({ anchorEl, close, reset }: { anchorEl: any; close: () => void; reset: () => void }) => {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [all, setAll] = useState<TokenManageList | null>(null);
  const [tokenList, setTokenList] = useState<TokenManageList | null>(null);
  const [tokenAddressHelper, setTokenAddressHelper] = useState<HelperType | null>(null);
  const [tokenAddress, setTokenAddress] = useState('');
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [chainId, setChainId] = useState('');
  const [loading, setLoading] = useState(false);
  const { chainList } = useContext(ChainContext);
  console.log('🚀 ~ file: TokenManage.tsx:45 ~ TokenManage ~ chainList:', chainList);
  const handleChainId = useCallback(() => {
    if (chainList) {
      const obj = chainList.find((item: ChainType) => {
        return item.name === 'Ethereum';
      });
      setChainId(() => {
        return obj ? String(obj!.chainId) : '';
      });
    } else {
      setChainId('');
    }
  }, [chainList]);
  const current = util.getCache('current');
  const idOpen = useMemo(() => {
    return {
      id: anchorEl ? 'simple-popover-manage' : undefined,
      open: Boolean(anchorEl)
    };
  }, [anchorEl]);
  const handlePopoverClose = () => {
    close();
  };
  const handleTokenManage = useCallback(async () => {
    const res = await handleTokenManageList({ walletId: current.walletId });
    console.log('🚀 ~ file: TokenManageInfo.tsx:25 ~ handleTokenManage ~ res:', res);
    setAll(res);
    if (res) {
      setTokenList(res);
    }
  }, [current.walletId]);
  const handleSwitchChange = async (item: TokenManageInfo, boo: boolean) => {
    console.log('🚀 ~ file: TokenManage.tsx:33 ~ handleSwitchChange ~ boo:', boo);
    let res;
    const params = {
      walletId: current.walletId,
      tokenId: item.multiId ? 0 : item.tokens[0].tokenId,
      multiId: item.multiId
    };
    if (item.isHide) {
      res = await handleWalletShowToken(params);
    } else {
      res = await handleWalletHideToken(params);
    }
    if (res!.code === 0) {
      handleTokenManage();
      reset();
    }
  };
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    console.log(value);
    setSearch(value);
    if (value) {
      const keywords = value.toLocaleLowerCase();
      const arr = tokenList!.filter((item: TokenManageInfo) => item.name.toLocaleLowerCase().includes(keywords));
      console.log('🚀 ~ file: MenuChain.tsx:79 ~ handleSearch ~ arr:', arr);
      setTokenList([...arr]);
    } else {
      setTokenList([...all!]);
    }
  };
  useEffect(() => {
    handleChainId();
    handleTokenManage();
  }, [handleChainId, handleTokenManage]);
  const handleAddToken = () => {
    setTokenAddress('');
    setStep(2);
  };
  const handleBack = () => {
    setTokenAddress('');
    setStep(1);
  };
  const handleChainChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    console.log('🚀 ~ file: TokenManage.tsx:120 ~ handleChainChange ~ value:', value);
    setChainId(value);
    setTokenAddress('');
  };
  const handleTokenAddress = useCallback(
    (value: string) => {
      const str = value.trim();
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('assets.tokenEmpty'),
          boo: true
        };
        setTokenAddressHelper(helperData);
        return false;
      } else if (!ethers.isAddress(value)) {
        const helperData: HelperType = {
          text: t('assets.tokenError'),
          boo: true
        };
        setTokenAddressHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setTokenAddressHelper(helperData);
        return true;
      }
    },
    [t]
  );
  const handleChangeTokenAddress = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setTokenAddress(value);
    handleTokenAddress(value);
  };
  const handleConfirm = async () => {
    const params = {
      chainId: Number(chainId),
      tokenAddress: tokenAddress,
      walletId: current.walletId
    };
    const boo = handleTokenAddress(tokenAddress);
    if (boo) {
      setLoading(true);
      const res = await handleWalletAddToken(params);
      setLoading(false);
      setIsOpen(true);
      if (res) {
        if (res.code === 0) {
          handleTokenManage();
          reset();
          setSeverity('success');
          setMessage(t('nav.dosuccess'));
          setStep(1);
        } else {
          setMessage(res.message);
          setSeverity('error');
        }
      } else {
        setMessage(t('nav.error'));
        setSeverity('error');
      }
    }
  };
  const handleBarClose = () => {
    setIsOpen(false);
  };
  return (
    <>
      <Popover
        id={idOpen.id}
        open={idOpen.open}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}>
        <Box sx={{ p: 2 }} width={350}>
          {step === 1 ? (
            <Box>
              <Box sx={{ px: 2 }}>
                <TextField
                  fullWidth
                  value={search}
                  id="outlined-basic"
                  label={t('assets.search')}
                  variant="outlined"
                  size="small"
                  placeholder={t('assets.search')}
                  onChange={handleSearch}
                />
              </Box>
              <Box sx={{ p: 2, maxHeight: '400px', overflowY: 'auto' }}>
                {tokenList
                  ? tokenList.map((item: TokenManageInfo, index: number) => {
                      return (
                        <Box key={index} mb={1}>
                          <FormControlLabel
                            value="start"
                            control={
                              <Switch
                                color="primary"
                                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                                  const boo = event.target.checked;
                                  handleSwitchChange(item, boo);
                                }}
                                checked={!item.isHide}
                              />
                            }
                            label={
                              <Stack flexGrow={0} direction="row" alignItems="center" justifyContent="space-between">
                                <Badge
                                  color="secondary"
                                  variant="standard"
                                  overlap="rectangular"
                                  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                                  badgeContent={
                                    item.isMulti ? <Typography fontSize={10}>{t('assets.more')}</Typography> : null
                                  }
                                  sx={{
                                    '& .MuiBadge-badge': {
                                      bottom: '23px'
                                    }
                                  }}>
                                  {item.logoUrl ? (
                                    <Avatar src={item.logoUrl} sx={{ width: 40, height: 40 }}></Avatar>
                                  ) : (
                                    <Avatar sx={{ width: 40, height: 40 }}>
                                      <ImageIcon fontSize="small" />
                                    </Avatar>
                                  )}
                                </Badge>
                                <Typography width={150} fontSize={14} ml={1}>
                                  {item.symbol}
                                </Typography>
                              </Stack>
                            }
                            labelPlacement="start"
                          />
                        </Box>
                      );
                    })
                  : ''}
              </Box>
              <Box sx={{ p: 2, textAlign: 'center' }}>
                <Button onClick={handleAddToken}>{t('assets.tokenAdd')}</Button>
              </Box>
            </Box>
          ) : (
            <Box p={2}>
              <Box mb={5}>
                <Button startIcon={<ArrowBackIosIcon fontSize="small" />} onClick={handleBack}>
                  {t('assets.back')}
                </Button>
              </Box>
              <FormControl sx={{ minWidth: 120, width: '100%', mb: 3 }}>
                <InputLabel id="chain-select-helper-label">{t('assets.network')}</InputLabel>
                <Select
                  labelId="chain-select-helper-label"
                  id="chain-simple-select-helper"
                  value={String(chainId)}
                  label={`${t('assets.network')}`}
                  onChange={handleChainChange}
                  MenuProps={{
                    style: {
                      maxHeight: 400
                    }
                  }}
                  sx={{
                    '& .MuiInputBase-input.MuiSelect-select': {
                      display: 'flex',
                      alignItems: 'center'
                    }
                  }}
                  size="small">
                  {chainList ? (
                    chainList.map((item: ChainType) => {
                      return (
                        <MenuItem
                          disabled={!item.customTokens}
                          value={String(item.chainId)}
                          key={String(item.chainId)}
                          sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          {item.logoUrl ? (
                            <Avatar src={item.logoUrl} sx={{ width: 25, height: 25 }}></Avatar>
                          ) : (
                            <Avatar sx={{ width: 25, height: 25 }}>
                              <ImageIcon fontSize="small" />
                            </Avatar>
                          )}
                          <ListItemText primary={item.name} sx={{ ml: 1 }}></ListItemText>
                        </MenuItem>
                      );
                    })
                  ) : (
                    <MenuItem value={0} disabled>
                      <em className="text-sm">{t('login.no')}</em>
                    </MenuItem>
                  )}
                </Select>
              </FormControl>
              <FormControl sx={{ minWidth: 120, width: '100%', mb: 8 }}>
                <TextField
                  label={t('assets.tokenAddress')}
                  onChange={handleChangeTokenAddress}
                  autoComplete="off"
                  variant="outlined"
                  size="small"
                  color="secondary"
                  value={tokenAddress}
                  error={tokenAddressHelper ? tokenAddressHelper.boo : false}
                  fullWidth
                  helperText={tokenAddressHelper ? tokenAddressHelper.text : ''}
                />
              </FormControl>
              <Stack direction="row" justifyContent="center">
                <Button variant="filled" sx={{ ml: 3 }} onClick={handleConfirm}>
                  {t('login.confirm')}
                </Button>
              </Stack>
            </Box>
          )}
        </Box>
      </Popover>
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
    </>
  );
};

export default TokenManage;
