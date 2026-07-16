import LoadMask from '@/components/loading/LoadMask';
import { AllowanceData, AssetsItem, ChainType, EthTxParams, GasInfoParams, SwapVerify } from '@/dataType';
import { handleWalletInfo } from '@/plugins/chain/wallet';
import { handleCheckAllowance, handleGasInfo, handleTxSend } from '@/plugins/request/api';
import util from '@/plugins/util';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  approveDataSlice,
  dexTypeSlice,
  getOkxApprove,
  getOkxSwap,
  getOneinchApprove,
  getOneinchSwap,
  isBestSlice,
  okxSwapSlice,
  oneinchSwapSlice,
  outputSlice,
  resetSwap,
  txSlice
} from '@/store/swap';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import ImageIcon from '@mui/icons-material/Image';
import {
  Alert,
  Avatar,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Snackbar,
  Stack,
  TextField,
  Typography
} from '@mui/material';
import { useRafInterval } from 'ahooks';
import { ChangeEvent, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import ChainContext from '../drawer/ChainContext';
import DexNetwork from './DexNetwork';
import SlippageSetting from './SlippageSetting';
import SwapApprove from './SwapApprove';
import TargetToken from './TargetToken';

const SwapBox = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const okxSwap = useAppSelector(okxSwapSlice);
  const oneinchSwap = useAppSelector(oneinchSwapSlice);
  const tx = useAppSelector(txSlice);
  const dexType = useAppSelector(dexTypeSlice);
  const isBest = useAppSelector(isBestSlice);
  const output = useAppSelector(outputSlice);
  const approveData = useAppSelector(approveDataSlice);
  const { chainList } = useContext(ChainContext);
  const walletCurrent = util.getCache('walletCurrent');
  const current = util.getCache('current');
  const [ecoValue, setEcoValue] = useState('');
  const [selectValue, setSelectValue] = useState('');
  const [chainInfo, setChainInfo] = useState<ChainType | null>(null);
  const [selectInfo, setSelectInfo] = useState<ChainType | null>(null);
  const [assetsTarget, setAssetsTarget] = useState<AssetsItem | null>(null);
  const [assetsSelect, setAssetsSelect] = useState<AssetsItem | null>(null);
  const [inputMark, setInputMark] = useState('first');
  const [isTarget, setIsTarget] = useState(false);
  console.log('🚀 ~ file: TargetToken.tsx:88 ~ chainList:', chainList);
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [isOpen, setIsOpen] = useState(false);
  const [slippage, setSlippage] = useState('0.5');
  const [allwoance, setAllowance] = useState<AllowanceData | null>(null);
  const [isApprove, setIsApprove] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isRequest, setIsRequest] = useState(false);
  const [interval, setInterval] = useState<number | undefined>(undefined);
  const [verify, setVerify] = useState<SwapVerify>({
    isDisabled: true,
    tipText: 'Enter an amount',
    isAllowance: false
  });
  const isAllowence = useMemo(async () => {
    if (tx && assetsTarget && approveData) {
      const res = await handleCheckAllowance({
        chainId: assetsTarget.chainId,
        walletId: current.walletId,
        tokenId: assetsTarget.tokenId,
        spender: approveData.contractAddress,
        amount: util.parseUnits(ecoValue, assetsTarget.decimals)
      });
      setAllowance(res);
      return res ? res.isSatisfied : false;
    }
    return false;
  }, [approveData, assetsTarget, current.walletId, ecoValue, tx]);
  const handleVerify = useCallback(async () => {
    const isAllow = await isAllowence;
    if (isRequest) {
      setVerify(() => {
        return {
          isDisabled: true,
          tipText: 'Calculating',
          isAllowance: false
        };
      });
    } else if (!assetsTarget || !assetsSelect) {
      setVerify(() => {
        return {
          isDisabled: true,
          tipText: 'Select target token',
          isAllowance: false
        };
      });
    } else if (Number(ecoValue) <= 0 && Number(selectValue) <= 0) {
      setVerify(() => {
        return {
          isDisabled: true,
          tipText: t('assets.maxZero'),
          isAllowance: false
        };
      });
    } else if (util.comparedTo(ecoValue, assetsTarget!.amount)) {
      setVerify(() => {
        return {
          isDisabled: true,
          tipText: 'Insufficient balance',
          isAllowance: false
        };
      });
    } else if (util.comparedTo(0, selectValue)) {
      setVerify(() => {
        return {
          isDisabled: true,
          tipText: 'Insufficient balance9',
          isAllowance: false
        };
      });
    } else if (!isAllow) {
      setVerify(() => {
        return {
          isDisabled: false,
          tipText: 'Insufficient quantity, please approve',
          isAllowance: true
        };
      });
    } else {
      setVerify(() => {
        return {
          isDisabled: false,
          tipText: t('assets.submit'),
          isAllowance: false
        };
      });
    }
  }, [assetsSelect, assetsTarget, ecoValue, isAllowence, isRequest, selectValue, t]);
  const walletData = useMemo(async () => {
    if (chainInfo) {
      const walletInfo = await handleWalletInfo(chainInfo.name, walletCurrent!.index, walletCurrent!.mnemonic);
      return walletInfo;
    }
    return null;
  }, [chainInfo, walletCurrent]);
  const handleGetOkxSwap = useCallback(async () => {
    const walletInfo = await walletData;
    if (assetsTarget && assetsSelect && ecoValue && chainInfo && walletInfo) {
      if (!util.comparedTo(ecoValue, assetsTarget.amount)) {
        await dispatch(
          getOkxSwap({
            chainId: chainInfo.chainId,
            amount: util.parseUnits(ecoValue, Number(assetsTarget.decimals)),
            fromTokenAddress: assetsTarget.tokenAddress,
            toTokenAddress: assetsSelect.tokenAddress,
            slippage: slippage,
            userWalletAddress: walletInfo.address
          })
        );
      } else {
        setIsRequest(false);
      }
    }
  }, [assetsSelect, assetsTarget, chainInfo, dispatch, ecoValue, slippage, walletData]);

  const handleGetOneinchSwap = useCallback(async () => {
    const walletInfo = await walletData;
    if (assetsTarget && assetsSelect && ecoValue && chainInfo && walletInfo) {
      if (!util.comparedTo(ecoValue, assetsTarget.amount)) {
        await dispatch(
          getOneinchSwap({
            chain: chainInfo.chainId,
            src: assetsTarget.tokenAddress,
            dst: assetsSelect.tokenAddress,
            amount: util.parseUnits(ecoValue, Number(assetsTarget.decimals)),
            from: walletInfo.address,
            origin: walletInfo.address,
            slippage: slippage // 滑点 min: 0; max: 50
          })
        );
      } else {
        setIsRequest(false);
      }
    }
  }, [assetsSelect, assetsTarget, chainInfo, dispatch, ecoValue, slippage, walletData]);
  const handleApproveData = useCallback(async () => {
    if (chainInfo && assetsTarget && ecoValue) {
      if (dexType === 0) {
        if (isBest) {
          await dispatch(
            getOneinchApprove({
              chainId: chainInfo.chainId,
              tokenAddress: assetsTarget.tokenAddress,
              amountIn: util.parseUnits(ecoValue, Number(assetsTarget.decimals))
            })
          );
        } else {
          await dispatch(
            getOkxApprove({
              chainId: chainInfo.chainId,
              tokenAddress: assetsTarget.tokenAddress,
              amountIn: util.parseUnits(ecoValue, Number(assetsTarget.decimals))
            })
          );
        }
      } else if (dexType === 1) {
        await dispatch(
          getOneinchApprove({
            chainId: chainInfo.chainId,
            tokenAddress: assetsTarget.tokenAddress,
            amountIn: util.parseUnits(ecoValue, Number(assetsTarget.decimals))
          })
        );
      } else if (dexType === 2) {
        await dispatch(
          getOkxApprove({
            chainId: chainInfo.chainId,
            tokenAddress: assetsTarget.tokenAddress,
            amountIn: util.parseUnits(ecoValue, Number(assetsTarget.decimals))
          })
        );
      }
    }
  }, [assetsTarget, chainInfo, dexType, dispatch, ecoValue, isBest]);
  const clearInterval = useRafInterval(() => {
    handleGetOneinchSwap();
    handleGetOkxSwap();
  }, interval);
  /*   useEffect(() => {
    handleGetOneinchSwap();
    handleGetOkxSwap();
  }, [handleGetOkxSwap, handleGetOneinchSwap]); */
  const handleSelectValue = useCallback(async () => {
    if (output) {
      setSelectValue(util.format(output));
      setIsRequest(false);
    } else {
      setSelectValue('');
    }
  }, [output]);

  const handleTokenValue = (event: ChangeEvent<HTMLInputElement>) => {
    setIsRequest(true);
    console.log(event.target.value);
    const { value } = event.target;
    console.log('🚀 ~ file: SwapBox.tsx:13 ~ handleTokenValue ~ value:', value);
    if (Number(value) === 0) {
      setSelectValue('');
      dispatch(resetSwap());
    }
    if (Number(value) > 0) {
      setInterval(5000);
    }
    setEcoValue(value);
  };

  const handleTargetToken = () => {
    setIsTarget(true);
    setInputMark('first');
  };
  const handleSelectToken = () => {
    setIsTarget(true);
    setInputMark('second');
  };
  const handleCloseDialog = (boo: boolean) => {
    setIsTarget(boo);
  };
  const handleGetTargetCoin = (tokensInfo: AssetsItem, chainInfo: ChainType) => {
    console.log('🚀 ~ file: SwapBox.tsx:233 ~ handleGetTargetCoin ~ chainInfo:', chainInfo);
    console.log(inputMark);
    setInterval(undefined);
    if (inputMark === 'first') {
      if (assetsTarget && assetsTarget.tokenAddress === tokensInfo.tokenAddress) {
        setAssetsTarget(null);
        setAssetsSelect(tokensInfo);
      } else if (!assetsTarget && assetsSelect && assetsSelect?.tokenAddress === tokensInfo.tokenAddress) {
        setAssetsTarget(null);
      } else {
        setAssetsTarget(tokensInfo);
      }
      setEcoValue('');
      setChainInfo(chainInfo);
      setSelectValue('');
    } else {
      if (assetsSelect && assetsSelect.tokenAddress === tokensInfo.tokenAddress) {
        setAssetsSelect(null);
        setAssetsTarget(tokensInfo);
      } else if (assetsTarget && !assetsSelect && assetsTarget.tokenAddress === tokensInfo.tokenAddress) {
        setAssetsSelect(null);
      } else {
        setAssetsSelect(tokensInfo);
      }
      setSelectValue('');
      setSelectInfo(chainInfo);
    }
    clearInterval();
    dispatch(resetSwap());
  };
  const handleChangeToken = () => {
    if (assetsTarget || assetsSelect) {
      setSelectInfo(chainInfo);
      setAssetsSelect(assetsTarget);
      setChainInfo(selectInfo);
      setAssetsTarget(assetsSelect);
      setEcoValue(selectValue);
      setSelectValue('');
    }
  };
  useEffect(() => {
    handleSelectValue();
  }, [handleSelectValue]);
  useEffect(() => {
    handleApproveData();
  }, [handleApproveData]);
  const handleBarClose = () => {
    setIsOpen(false);
  };
  const handleChangeSlippage = (point: string) => {
    setSlippage(point);
  };
  useEffect(() => {
    handleVerify();
  }, [handleVerify]);
  const handleSubmit = async () => {
    setInterval(undefined);
    setLoading(true);
    console.log(tx);
    if (assetsTarget && tx) {
      let paramsData = {} as EthTxParams;
      const walletInfo = await handleWalletInfo(assetsTarget.chainName, walletCurrent!.index, walletCurrent!.mnemonic);
      if (assetsTarget.tokenAddress === util.nativeTokenAddress(assetsTarget.chainId)) {
        const amountIn = util.parseUnits(ecoValue, assetsTarget.decimals);
        const params: GasInfoParams = {
          chainId: assetsTarget.chainId,
          from: walletInfo!.address,
          to: tx.to,
          value: amountIn,
          data: tx.data
        };
        const gasInfo = await handleGasInfo(params);
        console.log('🚀 ~ file: SwapBox.tsx:258 ~ handleSubmit ~ gasInfo:', gasInfo);
        if (gasInfo) {
          paramsData = {
            data: {
              chainId: assetsTarget.chainId,
              type: 2, // EIP-1559; Type 2
              to: tx.to,
              nonce: gasInfo.nonce,
              value: amountIn,
              data: tx.data,
              gasLimit: gasInfo.gasLimit,
              maxPriorityFeePerGas: util.parseUnits(gasInfo.maxPriorityFeePerGas, 9),
              maxFeePerGas: util.parseUnits(gasInfo.maxFeePerGas, 9)
            },
            privateKey: walletInfo!.privateKey as string
          };
        }
      } else {
        const params: GasInfoParams = {
          chainId: assetsTarget.chainId,
          from: walletInfo!.address,
          to: tx.to,
          data: tx.data
        };
        const gasInfo = await handleGasInfo(params);
        if (gasInfo && walletInfo) {
          paramsData = {
            data: {
              chainId: assetsTarget.chainId,
              type: 2, // EIP-1559; Type 2
              to: tx.to,
              data: tx.data,
              nonce: gasInfo.nonce,
              gasLimit: gasInfo.gasLimit,
              maxPriorityFeePerGas: util.parseUnits(gasInfo.maxPriorityFeePerGas, 9),
              maxFeePerGas: util.parseUnits(gasInfo.maxFeePerGas, 9)
            },
            privateKey: walletInfo.privateKey as string
          };
        }
      }
      if (walletInfo) {
        const sendTx = await walletInfo.wallet.signTransaction(paramsData);
        console.log('🚀 ~ file: Transfer.tsx:84 ~ handleNext ~ sendTx:', sendTx);
        const res = await handleTxSend({
          walletId: current.walletId,
          chainId: assetsTarget.chainId,
          txData: sendTx
        });
        console.log('🚀 ~ file: Transfer.tsx:87 ~ handleNext ~ res:', res);
        setIsOpen(true);
        if (res.code === 0) {
          setMessage(t('nav.dosuccess'));
          setSeverity('success');
          setEcoValue('');
          setSelectValue('');
          setLoading(false);
          setTimeout(() => {
            window.location.reload();
          }, 3000);
        } else {
          setMessage(res.message);
          setSeverity('error');
          setLoading(false);
        }
      }
    }
    setLoading(false);
  };
  const handleOpenApprove = () => {
    setInterval(undefined);
    setIsApprove(true);
  };
  const handleApproveClose = () => {
    setIsApprove(false);
  };
  const handleReload = () => {
    setTimeout(() => {
      window.location.reload();
    }, 3000);
  };
  return (
    <Box>
      <SlippageSetting changeSlippage={handleChangeSlippage}></SlippageSetting>
      <Box height={40} display="flex" alignItems="center" justifyContent="space-between">
        {chainInfo ? (
          <>
            <Stack direction="row" alignItems={'center'}>
              <Typography variant="body2">{t('swap.from')}</Typography>
              <Avatar alt="logo url" src={chainInfo.logoUrl} sx={{ width: 25, height: 25, mx: 1 }} />
              <Typography variant="body2">{chainInfo.name}</Typography>
            </Stack>
            <Stack direction="row">
              <Typography variant="body2" mr={1}>
                {t('swap.balance')}:
              </Typography>
              {assetsTarget ? (
                <Typography variant="body1" textAlign="right" component="span">
                  {util.format(assetsTarget.amount)}
                </Typography>
              ) : (
                ''
              )}
            </Stack>
          </>
        ) : (
          ''
        )}
      </Box>
      <Box>
        <TextField
          id="input-with-icon-textfield-select"
          type="number"
          required
          fullWidth
          value={ecoValue}
          onChange={handleTokenValue}
          onFocus={(e) =>
            e.target.addEventListener(
              'wheel',
              function (e) {
                e.preventDefault();
              },
              { passive: false }
            )
          }
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                {assetsTarget ? (
                  <IconButton onClick={handleTargetToken}>
                    {assetsTarget.logoUrl ? (
                      <Avatar src={assetsTarget.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
                    ) : (
                      <Avatar sx={{ width: 30, height: 30 }}>
                        <ImageIcon fontSize="small" />
                      </Avatar>
                    )}
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {assetsTarget.symbol}
                    </Typography>
                  </IconButton>
                ) : (
                  <IconButton onClick={handleTargetToken}>
                    <Typography variant="body2" sx={{ ml: 1 }}>
                      {t('swap.target')}
                    </Typography>
                  </IconButton>
                )}
              </InputAdornment>
            )
          }}
          variant="outlined"
        />
      </Box>
      <Stack sx={{ my: 3 }} color={'secondary.light'} direction="row" justifyContent="center">
        <IconButton onClick={handleChangeToken} size="small">
          <FlipCameraAndroidIcon fontSize="large" color="inherit" />
        </IconButton>
      </Stack>
      <Box>
        <Box height={40} display="flex" alignItems="center" justifyContent="space-between">
          {selectInfo ? (
            <>
              <Stack direction="row" alignItems={'center'}>
                <Typography variant="body2">{t('swap.to')}</Typography>
                <Avatar alt="logo url" src={selectInfo.logoUrl} sx={{ width: 25, height: 25, mx: 1 }} />
                <Typography variant="body2">{selectInfo.name}</Typography>
              </Stack>
              <Stack direction="row">
                <Typography variant="body2" mr={1}>
                  {t('swap.hold')}:
                </Typography>
                {assetsSelect ? (
                  <Typography variant="body1" textAlign="right" component="span">
                    {util.format(assetsSelect.amount)}
                  </Typography>
                ) : (
                  ''
                )}
              </Stack>
            </>
          ) : (
            ''
          )}
        </Box>
        <Box>
          <TextField
            id="input-with-icon-textfield-select"
            required
            fullWidth
            disabled
            value={selectValue}
            onFocus={(e) =>
              e.target.addEventListener(
                'wheel',
                function (e) {
                  e.preventDefault();
                },
                { passive: false }
              )
            }
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  {assetsSelect ? (
                    <IconButton onClick={handleSelectToken}>
                      {assetsSelect.logoUrl ? (
                        <Avatar src={assetsSelect.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
                      ) : (
                        <Avatar sx={{ width: 30, height: 30 }}>
                          <ImageIcon fontSize="small" />
                        </Avatar>
                      )}
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {assetsSelect.symbol}
                      </Typography>
                    </IconButton>
                  ) : (
                    <IconButton onClick={handleSelectToken}>
                      <Typography variant="body2" sx={{ ml: 1 }}>
                        {t('swap.target')}
                      </Typography>
                    </IconButton>
                  )}
                </InputAdornment>
              )
            }}
            variant="outlined"
          />
        </Box>
      </Box>
      {oneinchSwap && okxSwap ? <DexNetwork ecoValue={ecoValue} slippage={slippage}></DexNetwork> : ''}
      <Stack my={5} direction="row" justifyContent="space-around">
        {verify.isAllowance ? (
          <Button variant="filled" onClick={handleOpenApprove} color="error">
            {verify.tipText}
          </Button>
        ) : (
          <Button variant="filled" onClick={handleSubmit} disabled={verify.isDisabled}>
            {verify.tipText}
          </Button>
        )}
      </Stack>
      <TargetToken
        isTarget={isTarget}
        walletId={current.walletId}
        closeDialog={handleCloseDialog}
        targetCoin={handleGetTargetCoin}></TargetToken>
      {assetsTarget && allwoance ? (
        <SwapApprove
          isApprove={isApprove}
          approveToken={assetsTarget}
          close={handleApproveClose}
          allwoance={allwoance}
          routeAddress={approveData!.contractAddress}
          reload={handleReload}></SwapApprove>
      ) : (
        ''
      )}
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

export default SwapBox;
