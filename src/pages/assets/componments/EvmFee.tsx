import { EstimatedGasFees, GasInfo, GasParams, HelperType } from '@/dataType';
import { handleEstimatedGasFees } from '@/plugins/request/api';
import util from '@/plugins/util';
import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  IconButton,
  InputAdornment,
  OutlinedInput,
  Popover,
  Radio,
  RadioGroup,
  Stack,
  Typography
} from '@mui/material';
import { useRafInterval } from 'ahooks';
import { ChangeEvent, memo, useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';

const SelectFee = ({
  selectAnchorEl,
  chainId,
  gasInfo,
  close,
  resetParams
}: {
  selectAnchorEl: HTMLButtonElement | null;
  chainId: number;
  gasInfo: GasInfo;
  close: () => void;
  resetParams: (_params: GasParams) => void;
}) => {
  console.log('🚀 ~ file: SelectFee.tsx:35 ~ gasInfo:', gasInfo);
  const { t } = useTranslation();
  //  const [severity, setSeverity] = useState('error');
  // const [message, setMessage] = useState(t('nav.dosuccess'));
  // const [isOpen, setIsOpen] = useState(false);
  // const [loading, setLoading] = useState(false);
  const [isCustom, setIsCustom] = useState(false);
  const [gasFee, setGasFee] = useState<EstimatedGasFees | null>(null);
  const [geeValue, setGeeValue] = useState('slow');
  const [gasPrice, setGasPrice] = useState(gasInfo.maxPriorityFeePerGas);
  const [helperGasPrice, setHelperGasPrice] = useState<HelperType | null>(null);
  const [gasLimit, setGasLimit] = useState(gasInfo.gasLimit);
  const [helperGasLimit, setHelperGasLimit] = useState<HelperType | null>(null);
  const [gasBase, setGasBase] = useState(util.formatUnits(gasInfo.maxFeePerGas, 9));
  const [gasBaseGwei, setGasBaseGwei] = useState(gasInfo.maxFeePerGas);
  const [gasPriceGwei, setGasPriceGwei] = useState(gasInfo.maxPriorityFeePerGas);
  const [gasBaseHelper, setGasBaaseHelper] = useState<HelperType | null>(null);
  const [interval, setInterval] = useState<number | undefined>(undefined);
  const handleGetGasFee = useCallback(async () => {
    const res = await handleEstimatedGasFees(chainId);
    setGasFee(res);
  }, [chainId]);
  const clear = useRafInterval(() => {
    handleGetGasFee();
  }, interval);
  const idOpen = useMemo(() => {
    const obj = {
      id: selectAnchorEl ? 'simple-popover-fee' : undefined,
      open: Boolean(selectAnchorEl)
    };
    if (selectAnchorEl) {
      setInterval(5000);
    } else {
      setInterval(undefined);
      clear();
    }
    return obj;
  }, [clear, selectAnchorEl]);
  const handlePopoverClose = () => {
    close();
    setGeeValue('slow');
  };
  /*   const handleBarClose = () => {
    setIsOpen(false);
  }; */
  useEffect(() => {
    handleGetGasFee();
  }, [handleGetGasFee]);

  const handleGeeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = (event.target as HTMLInputElement).value;
    console.log('🚀 ~ file: SelectFee.tsx:64 ~ handleGeeChange ~ value:', value);
    setGeeValue(value);
    if (value === 'custom') {
      setIsCustom(true);
    } else {
      setIsCustom(false);
    }
  };
  const gasShow = useMemo(() => {
    const obj = {
      value: '',
      money: ''
    };
    if (gasFee) {
      switch (geeValue) {
        case 'fast':
          obj.value = util.formatFixed(util.times(gasFee.fast.maxFeePerGas, gasInfo.gasLimit), 9);
          obj.money = util.formatDecimalPlaces(util.times(obj.value, gasFee.price), 6);
          setGasBaseGwei(gasFee.fast.maxFeePerGas);
          setGasPriceGwei(gasFee.fast.maxPriorityFeePerGas);
          break;
        case 'normal':
          obj.value = util.formatFixed(util.times(gasFee.normal.maxFeePerGas, gasInfo.gasLimit), 9);
          obj.money = util.formatDecimalPlaces(util.times(obj.value, gasFee.price), 6);
          setGasBaseGwei(gasFee.normal.maxFeePerGas);
          setGasPriceGwei(gasFee.normal.maxPriorityFeePerGas);
          break;
        case 'slow':
          obj.value = util.formatFixed(util.times(gasFee.slow.maxFeePerGas, gasInfo.gasLimit), 9);
          obj.money = util.formatDecimalPlaces(util.times(obj.value, gasFee.price), 6);
          setGasBaseGwei(gasFee.slow.maxFeePerGas);
          setGasPriceGwei(gasFee.slow.maxPriorityFeePerGas);
          break;
        case 'custom':
          setGasBaseGwei(() => {
            return gasBase ? util.formatFixed(gasBase, -9) : '';
          });
          obj.value = util.formatDecimalPlaces(util.times(gasBase, gasInfo.gasLimit), 6);
          obj.money = util.formatDecimalPlaces(util.times(obj.value, gasFee.price), 6);
          setGasPriceGwei(gasInfo.maxPriorityFeePerGas);
          break;
        default:
          obj.value = '';
          obj.money = '';
          break;
      }
      return obj;
    } else {
      return {
        value: '',
        money: ''
      };
    }
  }, [gasBase, gasFee, gasInfo.gasLimit, gasInfo.maxPriorityFeePerGas, geeValue]);
  const handleVerifyGasPrice = useCallback(
    (value: string) => {
      /* if (Number(value) <= 0) {
        const helperData: HelperType = {
          text: t('assets.maxZero'),
          boo: true
        };
        setHelperGasPrice(helperData);
        return false;
      } else  */ if (util.comparedTo(value, gasFee!.latestPriorityFeeRange[1])) {
        const helperData: HelperType = {
          text: t('assets.waste'),
          boo: true
        };
        setHelperGasPrice(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setHelperGasPrice(helperData);
        return true;
      }
    },
    [gasFee, t]
  );
  const handleChangeGasPrice = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setGasPrice(value);
      handleVerifyGasPrice(value);
    }
  };
  const handleVerifyGasLimit = useCallback(
    (value: string) => {
      console.log(util.comparedTo(21000, value));
      /* if (Number(value) <= 0) {
        const helperData: HelperType = {
          text: t('assets.maxZero'),
          boo: true
        };
        setHelperGasPrice(helperData);
        return false;
      } else  */ if (util.comparedTo(21000, value)) {
        const helperData: HelperType = {
          text: t('assets.low'),
          boo: true
        };
        setHelperGasLimit(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setHelperGasLimit(helperData);
        return true;
      }
    },
    [t]
  );
  const handleChangeGasLimit = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setGasLimit(Number(value));
      handleVerifyGasLimit(value);
    }
  };
  const handleVerifyGasBase = useCallback(
    (value: string) => {
      console.log(gasFee!.twelveHourBaseFeeRange[1]);
      console.log(util.formatUnits(gasFee!.twelveHourBaseFeeRange[1], 9));
      /* if (Number(value) <= 0) {
        const helperData: HelperType = {
          text: t('assets.maxZero'),
          boo: true
        };
        setHelperGasPrice(helperData);
        return false;
      } else  */ if (util.comparedTo(value, util.formatUnits(gasFee!.twelveHourBaseFeeRange[1], 9))) {
        const helperData: HelperType = {
          text: t('assets.base'),
          boo: true
        };
        setGasBaaseHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setGasBaaseHelper(helperData);
        return true;
      }
    },
    [gasFee, t]
  );
  const handleChangeGasBase = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    if (Number(value) >= 0) {
      setGasBase(util.parseUnits(value, 9));
      handleVerifyGasBase(value);
    }
  };
  const handleConfrim = () => {
    clear();

    const params: GasParams = {
      gasLimit,
      maxFeePerGas: gasBaseGwei,
      maxPriorityFeePerGas: gasPriceGwei,
      gasShow
    };
    resetParams(params);
  };
  const handleGasInfo = useCallback(() => {
    setGasPrice(gasInfo.maxPriorityFeePerGas);
    setGasBase(util.formatUnits(gasInfo.maxPriorityFeePerGas, 9));
    setGasLimit(gasInfo.gasLimit);
  }, [gasInfo]);
  useEffect(() => {
    handleGasInfo();
  }, [handleGasInfo]);
  return (
    <>
      <Popover
        id={idOpen.id}
        open={idOpen.open}
        anchorEl={selectAnchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'center',
          horizontal: 'right'
        }}
        transformOrigin={{
          vertical: 'center',
          horizontal: 'left'
        }}>
        <Box sx={{ p: 2, height: 450 }} width={350}>
          <Stack direction="row" alignItems="center" justifyContent="center" position="relative" mb={3}>
            <Typography fontWeight="bold" textAlign="center">
              {t('assets.selectFee')}
            </Typography>
            <IconButton
              color="secondary"
              aria-label="add an alarm"
              sx={{ position: 'absolute', right: 0 }}
              onClick={() => {
                handlePopoverClose();
              }}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <Stack direction="row" justifyContent="space-between">
            <Typography variant="body1">{t('assets.fee')}</Typography>
            <Stack>
              <Typography variant="body1" mb={1} textAlign="right">
                {gasShow.value ? gasShow.value : '0'} {gasInfo.symbol}
              </Typography>
              <Typography variant="body1" textAlign="right">
                $ {gasShow.money ? gasShow.money : '0'}
              </Typography>
            </Stack>
          </Stack>
          <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
          <Typography variant="body1" mb={1}>
            <Typography component="span" variant="body2">
              {t('assets.price')}（{gasBaseGwei} GWEI)* {t('assets.gas')}（{gasInfo.gasLimit}）
            </Typography>
          </Typography>
          {gasFee ? (
            <Box>
              <FormControl
                sx={{
                  width: '100%',
                  '& .MuiFormControlLabel-root': {
                    mr: 0
                  }
                }}>
                <FormLabel id="demo-controlled-radio-buttons-group">
                  <Stack direction="row" justifyContent="space-between" mb={1}>
                    <Typography component="span" variant="body2">
                      {t('assets.price')}
                    </Typography>
                    <Typography component="span" variant="body2">
                      {t('assets.transferTime')}
                    </Typography>
                  </Stack>
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  value={geeValue}
                  onChange={handleGeeChange}>
                  <FormControlLabel
                    value="fast"
                    sx={{
                      '& .MuiFormControlLabel-label': {
                        width: '100%'
                      }
                    }}
                    control={<Radio />}
                    label={
                      <Stack direction="row" justifyContent="space-between" width="100%" alignItems="center">
                        <Stack>
                          <Typography component="span" variant="body2">
                            {t('assets.top')}
                          </Typography>
                          <Stack direction="row" alignItems="center">
                            <Typography component="span" variant="body2">
                              {gasFee.fast.maxFeePerGas}
                            </Typography>
                            <Typography component="span" variant="body2" ml={1}>
                              GWEI
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="span" variant="body2">
                          ＜ 0.5 {t('assets.minute')}
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    value="normal"
                    sx={{
                      '& .MuiFormControlLabel-label': {
                        width: '100%'
                      }
                    }}
                    control={<Radio />}
                    label={
                      <Stack direction="row" justifyContent="space-between" width="100%" alignItems="center">
                        <Stack>
                          <Typography component="span" variant="body2">
                            {t('assets.fast')}
                          </Typography>
                          <Stack direction="row" alignItems="center">
                            <Typography component="span" variant="body2">
                              {gasFee.normal.maxFeePerGas}
                            </Typography>
                            <Typography component="span" variant="body2" ml={1}>
                              GWEI
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="span" variant="body2">
                          ＜ 2 {t('assets.minute')}
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    value="slow"
                    sx={{
                      '& .MuiFormControlLabel-label': {
                        width: '100%'
                      }
                    }}
                    control={<Radio />}
                    label={
                      <Stack direction="row" justifyContent="space-between" width="100%" alignItems="center">
                        <Stack>
                          <Typography component="span" variant="body2">
                            {t('assets.standard')}
                          </Typography>
                          <Stack direction="row" alignItems="center">
                            <Typography component="span" variant="body2">
                              {gasFee.slow.maxFeePerGas}
                            </Typography>
                            <Typography component="span" variant="body2" ml={1}>
                              GWEI
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="span" variant="body2">
                          ＜ 3 {t('assets.minute')}
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    value="custom"
                    control={<Radio />}
                    label={<Typography variant="body2">{t('assets.custom')}</Typography>}
                  />
                </RadioGroup>
              </FormControl>
              {isCustom ? (
                <>
                  <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
                  <Box>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <OutlinedInput
                        id="outlined-adornment-count"
                        type="InputNumber"
                        autoComplete="off"
                        size="small"
                        fullWidth
                        sx={{
                          fontSize: 12
                        }}
                        value={gasPrice}
                        onChange={handleChangeGasPrice}
                        endAdornment={
                          <InputAdornment position="end">
                            <Typography sx={{ fontSize: 12 }}>GWEI</Typography>
                          </InputAdornment>
                        }
                        /* error={helperGasPrice ? helperGasPrice.boo : false} */
                      />
                      <FormHelperText error={true}>{helperGasPrice ? helperGasPrice.text : ''}</FormHelperText>
                    </FormControl>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <OutlinedInput
                        id="outlined-adornment-count"
                        type="InputNumber"
                        autoComplete="off"
                        size="small"
                        sx={{
                          fontSize: 12
                        }}
                        fullWidth
                        value={gasLimit}
                        onChange={handleChangeGasLimit}
                        endAdornment={
                          <InputAdornment position="end">
                            <Typography sx={{ fontSize: 12 }}>GAS</Typography>
                          </InputAdornment>
                        }
                        error={helperGasLimit ? helperGasLimit.boo : false}
                      />
                      <FormHelperText error={true}>{helperGasLimit ? helperGasLimit.text : ''}</FormHelperText>
                    </FormControl>
                    <FormControl fullWidth sx={{ mb: 2 }}>
                      <OutlinedInput
                        id="outlined-adornment-count"
                        type="InputNumber"
                        autoComplete="off"
                        size="small"
                        sx={{
                          fontSize: 12
                        }}
                        fullWidth
                        value={gasBase}
                        onChange={handleChangeGasBase}
                        endAdornment={
                          <InputAdornment position="end">
                            <Typography sx={{ fontSize: 12 }}>{gasInfo.symbol}</Typography>
                          </InputAdornment>
                        }
                        error={gasBaseHelper ? gasBaseHelper.boo : false}
                      />
                      <FormHelperText error={true}>{gasBaseHelper ? gasBaseHelper.text : ''}</FormHelperText>
                    </FormControl>
                  </Box>
                </>
              ) : (
                ''
              )}
              <Stack direction="row" justifyContent="space-around" pb={5}>
                <Button variant="filled" onClick={handleConfrim}>
                  {t('login.confirm')}
                </Button>
              </Stack>
            </Box>
          ) : (
            ''
          )}
        </Box>
      </Popover>
      {/*   <Snackbar
        open={isOpen}
        autoHideDuration={3000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity={severity as any} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
      <LoadMask loading={loading}></LoadMask> */}
    </>
  );
};

export default memo(SelectFee);
