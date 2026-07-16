import { GasRate, HelperType } from '@/dataType';
import { handleBitcoinGasFees } from '@/plugins/request/api';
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
  close,
  resetParams
}: {
  selectAnchorEl: HTMLButtonElement | null;
  chainId: number;
  close: () => void;
  resetParams: (_params: { gasRate: number; price: number }) => void;
}) => {
  const { t } = useTranslation();
  const [isCustom, setIsCustom] = useState(false);
  const [rateValue, setRateValue] = useState('slow');
  const [rateCustom, setRateCustom] = useState('');
  const [gasRateInfo, setGasRateInfo] = useState<GasRate | null>(null);
  const [helperRateCustom, setHelperRateCustom] = useState<HelperType | null>(null);
  const [interval, setInterval] = useState<number | undefined>(undefined);
  const handleGasRate = useCallback(async () => {
    const res = await handleBitcoinGasFees(chainId);
    if (res) {
      setGasRateInfo(res);
    }
  }, [chainId]);
  const gasRate = useMemo(() => {
    let num = 0;
    if (gasRateInfo) {
      switch (rateValue) {
        case 'slow':
          num = Number(gasRateInfo.slow.fee);
          setRateCustom(gasRateInfo.slow.fee);
          break;
        case 'fast':
          num = Number(gasRateInfo.fast.fee);
          setRateCustom(gasRateInfo.fast.fee);
          break;
        case 'custom':
          num = Number(rateCustom);
          break;
        default:
          num = 0;
          break;
      }
    }
    return num;
  }, [gasRateInfo, rateCustom, rateValue]);
  const clear = useRafInterval(() => {
    handleGasRate();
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
    setRateValue('slow');
    setIsCustom(false);
  };
  useEffect(() => {
    handleGasRate();
  }, [handleGasRate]);

  const handleGeeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = (event.target as HTMLInputElement).value;
    console.log('🚀 ~ file: SelectFee.tsx:64 ~ handleGeeChange ~ value:', value);
    setRateValue(value);
    if (value === 'custom') {
      setIsCustom(true);
    } else {
      setIsCustom(false);
    }
  };
  const handleVerifyRateCustom = useCallback(
    (value: string) => {
      if (util.comparedTo(0, value)) {
        const helperData: HelperType = {
          text: t('assets.base'),
          boo: true
        };
        setHelperRateCustom(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setHelperRateCustom(helperData);
        return true;
      }
    },
    [t]
  );
  const handleChangeRateCustom = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setRateCustom(value);
    if (Number(value) >= 0) {
      handleVerifyRateCustom(value);
    }
  };
  const handleConfrim = () => {
    const boo = handleVerifyRateCustom(rateCustom);
    if (boo) {
      clear();
      resetParams({
        gasRate,
        price: gasRateInfo!.price
      });
    }
  };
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
                0
              </Typography>
              <Typography variant="body1" textAlign="right">
                $ 0
              </Typography>
            </Stack>
          </Stack>
          <Divider variant="middle" flexItem sx={{ mx: 0, my: 2 }} />
          <Typography variant="body1" mb={1}>
            <Typography component="span" variant="body2">
              {t('assets.price')} {rateCustom} sat/b * 0 bytes
            </Typography>
          </Typography>
          {gasRateInfo ? (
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
                      {t('assets.rates')}
                    </Typography>
                  </Stack>
                </FormLabel>
                <RadioGroup
                  aria-labelledby="demo-controlled-radio-buttons-group"
                  name="controlled-radio-buttons-group"
                  value={rateValue}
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
                        <Stack direction="row" alignItems="center">
                          <Typography component="span" variant="body2">
                            {t('assets.fast')}
                          </Typography>
                          <Stack direction="row" alignItems="center">
                            <Typography component="span" variant="body2" ml={1}>
                              ({gasRateInfo.fast.fee} sat/b)
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="span" variant="body2">
                          ＜ 30 {t('assets.minute')}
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
                        <Stack direction="row" alignItems="center">
                          <Typography component="span" variant="body2">
                            {t('assets.slow')}
                          </Typography>
                          <Stack direction="row" alignItems="center">
                            <Typography component="span" variant="body2" ml={1}>
                              ({gasRateInfo.slow.fee} sat/b)
                            </Typography>
                          </Stack>
                        </Stack>
                        <Typography component="span" variant="body2">
                          ＜ 120 {t('assets.minute')}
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
                        value={rateCustom}
                        onChange={handleChangeRateCustom}
                        size="small"
                        fullWidth
                        sx={{
                          fontSize: 12
                        }}
                        endAdornment={
                          <InputAdornment position="end">
                            <Typography sx={{ fontSize: 12 }}>sat/b</Typography>
                          </InputAdornment>
                        }
                        /* error={helperGasPrice ? helperGasPrice.boo : false} */
                      />
                      <FormHelperText error={true}>{helperRateCustom ? helperRateCustom.text : ''}</FormHelperText>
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
    </>
  );
};

export default memo(SelectFee);
