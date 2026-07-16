import { AssetsItem, AssetsList, ChainType } from '@/dataType';
import { handleAssets, handleOksWalletSupportChain } from '@/plugins/request/api';
import util from '@/plugins/util';
import CloseIcon from '@mui/icons-material/Close';
import ImageIcon from '@mui/icons-material/Image';
import SearchIcon from '@mui/icons-material/Search';
import type { SelectChangeEvent } from '@mui/material';
import {
  Avatar,
  Badge,
  Box,
  Button,
  Dialog,
  DialogContent,
  DialogTitle,
  FormControl,
  IconButton,
  InputAdornment,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { ChangeEvent, Fragment, memo, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChainContext from '../drawer/ChainContext';
import SkeletonBox from '../loading/SkeletonBox';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '&': {
    width: '40%',
    margin: 'auto',
    padding: 0
  },
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    width: '100%',
    minHeight: '60vh',
    maxHeight: '60vh'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(2)
  }
}));
const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  PaperProps: {
    style: {
      maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
      width: 250
    }
  }
};

const TargetToken = ({
  isTarget,
  walletId,
  closeDialog,
  targetCoin
}: {
  isTarget: boolean;
  walletId: string;
  closeDialog: (_boo: boolean) => void;
  targetCoin: (_tokensInfo: AssetsItem, _chainInfo: ChainType) => void;
}) => {
  const { chainList } = useContext(ChainContext);
  const walletCurrent = util.getCache('walletCurrent');
  console.log('🚀 ~ file: TargetToken.tsx:71 ~ walletCurrent:', walletCurrent);
  const current = util.getCache('current');
  const [assetsList, setAssetsList] = useState<AssetsList | null>(null);
  console.log('🚀 ~ file: TargetToken.tsx:73 ~ current:', current);
  const { t } = useTranslation();
  const [chainId, setChainId] = useState(137);
  const [ecoValue, setEcoValue] = useState('');
  const handleSearch = () => {};
  const handleWalletClose = () => {
    closeDialog(false);
  };
  const handleEcoValue = (event: ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
    setEcoValue(event.target.value);
  };

  const handleChange = (event: SelectChangeEvent<typeof chainId>) => {
    const {
      target: { value }
    } = event;
    console.log(value);
    setChainId(Number(value));
  };
  const handleSupportedChain = useCallback(async () => {
    const chain = await handleOksWalletSupportChain();
    console.log('🚀 ~ file: TargetToken.tsx:126 ~ handleSupportedChain ~ chain:', chain);
  }, []);

  const allParams = useMemo(() => {
    return {
      walletId,
      chainIds: [chainId],
      tokenIds: [],
      hideSmallValue: false,
      hideZeroValue: false
    };
  }, [chainId, walletId]);
  const handleGetAssetCommonAll = useCallback(async () => {
    const res = await handleAssets(allParams);
    console.log('🚀 ~ file: AssetsContent.tsx:60 ~ handleGetAssetCommonAll ~ res:', res);
    if (res) {
      setAssetsList(res);
    } else {
      setAssetsList(res);
    }
  }, [allParams]);
  useEffect(() => {
    handleGetAssetCommonAll();
  }, [handleGetAssetCommonAll]);
  useEffect(() => {
    handleSupportedChain();
  }, [handleSupportedChain]);
  const handleAssetsDetails = (item: AssetsItem, chainInfo: ChainType) => {
    closeDialog(false);
    if (item.tokenAddress) {
      targetCoin(item, chainInfo);
    } else {
      const tokenAddress = util.nativeTokenAddress(item.chainId);
      item.tokenAddress = tokenAddress;
      targetCoin(item, chainInfo);
    }
  };
  return (
    <BootstrapDialog
      fullWidth={true}
      onClose={handleWalletClose}
      aria-labelledby="customized-dialog-title"
      open={isTarget}>
      <DialogTitle sx={{ m: 0, p: 2 }} id="jutkey-customized-dialog-title">
        {t('swap.sleect')}
      </DialogTitle>
      <IconButton
        aria-label="close"
        onClick={handleWalletClose}
        sx={{
          position: 'absolute',
          right: 8,
          top: 8,
          color: (theme) => theme.palette.grey[500]
        }}>
        <CloseIcon />
      </IconButton>
      <DialogContent dividers sx={{ height: '50vh' }}>
        <Stack direction="row" alignItems="center" mb={2}>
          <Typography component="span" mr={1}>
            {t('swap.chain')}:
          </Typography>
          <FormControl sx={{ flex: 1 }}>
            <Select
              labelId="chain-simple-chip-label"
              id="chain-simple-chip"
              sx={{
                '& .MuiSelect-select': {
                  py: 1,
                  px: 2
                },
                '& .MuiInputBase-input.MuiSelect-select': {
                  display: 'flex',
                  alignItems: 'center'
                  // backgroundColor: (theme) => theme.palette.container.main
                },
                '& .MuiTypography-root': {
                  mr: 1
                }
              }}
              value={chainId}
              onChange={handleChange}
              MenuProps={MenuProps}>
              {chainList ? (
                chainList.map((item: ChainType) => (
                  <MenuItem key={item.chainId} value={item.chainId} sx={{ mb: 1 }}>
                    <Avatar alt="logo url" src={item.logoUrl} sx={{ width: 25, height: 25 }} />
                    <Typography ml={1}>{item.name}</Typography>
                  </MenuItem>
                ))
              ) : (
                <MenuItem>
                  <ListItemText primary={t('login.no')} />
                </MenuItem>
              )}
            </Select>
          </FormControl>
        </Stack>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          autoComplete="off"
          component="form"
          noValidate
          sx={{
            mb: 1
          }}>
          <TextField
            id="outlined-basic-textfield-seacrh"
            size="small"
            placeholder={t('swap.input')}
            fullWidth
            value={ecoValue}
            onChange={handleEcoValue}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              )
            }}
            variant="outlined"
          />
          <Button variant="filled" color="info" sx={{ ml: 2 }} onClick={handleSearch}>
            {t('swap.search')}
          </Button>
        </Stack>
        {
          <Box>
            {assetsList ? (
              <>
                {assetsList.length ? (
                  <List component="ul" sx={{ height: '45vh', overflowY: 'auto' }}>
                    {assetsList.map((item: AssetsItem) => {
                      return (
                        <ListItem
                          key={item.tokenId}
                          sx={{
                            justifyContent: 'space-between',
                            cursor: item.isSelect ? 'not-allowed' : 'pointer',
                            pointerEvents: item.isSelect ? 'none' : '',
                            background: item.isSelect ? '#ddd' : '',
                            borderRadius: 5
                          }}
                          onClick={() => {
                            if (chainList) {
                              const obj = chainList.find((item) => item.chainId === chainId);
                              handleAssetsDetails(item, obj!);
                            }
                          }}>
                          <Stack flexGrow={0} direction="row" alignItems="center">
                            {/*  <Box width={40}>{item.isSelect ? <CheckIcon color="success"></CheckIcon> : ''}</Box> */}
                            <Badge
                              color="primary"
                              variant="standard"
                              overlap="rectangular"
                              anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                              sx={{
                                '& .MuiBadge-badge': {
                                  bottom: '23px'
                                }
                              }}>
                              {item.logoUrl ? (
                                <Avatar src={item.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
                              ) : (
                                <Avatar sx={{ width: 30, height: 30 }}>
                                  <ImageIcon fontSize="small" />
                                </Avatar>
                              )}
                            </Badge>
                            <ListItemText primary={`${item.symbol}`} sx={{ ml: 1 }} />
                          </Stack>
                          <ListItemText
                            sx={{ flexGrow: 0, textAlign: 'right' }}
                            primary={
                              <Fragment>
                                <Typography variant="body1" textAlign="right" component="span">
                                  $ {util.format(item.currencyAmount)}
                                </Typography>
                              </Fragment>
                            }
                            secondary={
                              <Fragment>
                                <Typography variant="body1" textAlign="right" component="span">
                                  {util.format(item.amount)}
                                </Typography>
                              </Fragment>
                            }
                          />
                        </ListItem>
                      );
                    })}
                  </List>
                ) : (
                  <SkeletonBox num={3}></SkeletonBox>
                )}
              </>
            ) : (
              <Typography variant="body1" textAlign="center" my={5}>
                {t('login.no')}
              </Typography>
            )}
          </Box>
        }
      </DialogContent>
    </BootstrapDialog>
  );
};
export default memo(TargetToken);
