import { AllowanceData, AssetsItem, EthTxParams, GasInfo, GasInfoParams, HelperType } from '@/dataType';
import { handleWalletInfo } from '@/plugins/chain/wallet';
import { handleGasInfo, handleTxSend } from '@/plugins/request/api';
import util from '@/plugins/util';
import CloseIcon from '@mui/icons-material/Close';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DescriptionIcon from '@mui/icons-material/Description';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpIcon from '@mui/icons-material/Help';
import ImageIcon from '@mui/icons-material/Image';
import type { AccordionProps, AccordionSummaryProps } from '@mui/material';
import {
  accordionSummaryClasses,
  Alert,
  Avatar,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormHelperText,
  IconButton,
  InputAdornment,
  InputLabel,
  Snackbar,
  Stack,
  TextField,
  Tooltip,
  Typography
} from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import { styled } from '@mui/material/styles';
import { ChangeEvent, SyntheticEvent, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '&': {
    width: '40%',
    margin: 'auto',
    padding: 0
  },
  '& .MuiDialogContent-root': {
    padding: `${theme.spacing(3)} ${theme.spacing(5)}`,
    width: '100%'
    //  minHeight: '60vh',
    //   maxHeight: '60vh'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(2)
  }
}));
const Accordion = styled((props: AccordionProps) => <MuiAccordion disableGutters elevation={0} square {...props} />)(
  () => ({
    //  border: `1px solid ${theme.palette.divider}`,
    boxShadow: 'none',
    '&:not(:last-child)': {
      borderBottom: 0
    },
    '&::before': {
      display: 'none'
    }
  })
);

const AccordionSummary = styled((props: AccordionSummaryProps) => (
  <MuiAccordionSummary expandIcon={<ExpandMoreIcon fontSize="medium" color="primary" />} {...props} />
))(({ theme }) => ({
  color: `${theme.palette.primary.main}`,
  flexDirection: 'inherit',
  [`& .${accordionSummaryClasses.expandIconWrapper}.${accordionSummaryClasses.expanded}`]: {
    transform: 'rotate(180deg)'
  },
  [`& .${accordionSummaryClasses.content}.${accordionSummaryClasses.content}`]: {
    flexGrow: 0
  },
  [`& .${accordionSummaryClasses.content}`]: {
    marginLeft: theme.spacing(1)
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(255, 255, 255, .05)'
  })
}));

const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: '1px solid rgba(0, 0, 0, .125)'
}));

const SwapApprove = ({
  isApprove,
  approveToken,
  allwoance,
  routeAddress,
  close,
  reload
}: {
  isApprove: boolean;
  approveToken: AssetsItem;
  allwoance: AllowanceData | null;
  routeAddress: string;
  close: () => void;
  reload: () => void;
}) => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [amountIn, setAmountIn] = useState('');
  const [expanded, setExpanded] = useState<string | false>('');
  const [isNesting, setIsNesting] = useState(false);
  const [isNext, setIsNext] = useState(false);
  const [gasInfo, setGasInfo] = useState<GasInfo | null>(null);
  const [severity, setSeverity] = useState('error');
  const [message, setMessage] = useState(t('nav.dosuccess'));
  const [amountHelper, setAmountHelper] = useState<HelperType | null>(null);
  const [approveData, setApproveData] = useState('');
  const handleGetFeeInfo = useCallback(async () => {
    if (approveToken) {
      if (allwoance) {
        const params: GasInfoParams = {
          chainId: approveToken.chainId,
          from: approveToken.address,
          to: approveToken.tokenAddress,
          data: allwoance.allowanceData
        };
        console.log(allwoance.allowanceData);
        setApproveData(allwoance.allowanceData);
        const data = await handleGasInfo(params);
        setGasInfo(data);
      }
    }
  }, [allwoance, approveToken]);

  const handleDetailChange = (panel: string) => (_event: SyntheticEvent, newExpanded: boolean) => {
    setExpanded(newExpanded ? panel : false);
  };
  const handleApproveClose = () => {
    setExpanded('');
    setIsNext(false);
    setIsNesting(false);
    close();
  };
  const handleMaximum = () => {
    setAmountIn(approveToken.amount);
  };
  const handleAmountVerify = useCallback(
    (value: string) => {
      if (Number(value) <= 0) {
        const helperData: HelperType = {
          text: t('assets.maxZero'),
          boo: true
        };
        setAmountHelper(helperData);
        return false;
      } else if (util.greaterThanZero(value, approveToken.amount)) {
        const helperData: HelperType = {
          text: t('assets.maxAmount', { num: approveToken.amount, tokenSymbol: approveToken.symbol }),
          boo: true
        };
        setAmountHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: t('swap.operate', { num: value, tokenSymbol: approveToken.symbol }),
          boo: false
        };
        setAmountHelper(helperData);
        return true;
      }
    },
    [approveToken.amount, approveToken.symbol, t]
  );
  const handleAmountIn = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    // console.log('🚀 ~ file: SwapBox.tsx:13 ~ handleTokenValue ~ value:', value);
    setAmountIn(value);
    handleAmountVerify(value);
  };
  useEffect(() => {
    if (allwoance) {
      setAmountIn(String(util.formatUnits(allwoance.allowanceAmount, approveToken.decimals)));
      setAmountHelper({
        text: t('swap.operate', {
          num: String(util.formatUnits(allwoance.allowanceAmount, approveToken.decimals)),
          tokenSymbol: approveToken.symbol
        }),
        boo: false
      });
    }
  }, [allwoance, approveToken.decimals, approveToken.symbol, t]);

  useEffect(() => {
    handleGetFeeInfo();
  }, [handleGetFeeInfo]);
  const handleOpenNesting = () => {
    setIsNesting(true);
  };
  const handleNestingClose = () => {
    setIsNesting(false);
  };
  const handleApproveNext = () => {
    const isVerify = handleAmountVerify(amountIn);
    if (isVerify) {
      setIsNext(true);
    }
  };
  const handleOpenEdit = () => {
    setIsNext(false);
  };
  const handleApprove = async () => {
    const walletCurrent = util.getCache('walletCurrent');
    const current = util.getCache('current');
    const walletInfo = await handleWalletInfo(approveToken.chainName, walletCurrent!.index, walletCurrent!.mnemonic);
    console.log('🚀 ~ file: SwapApprove.tsx:175 ~ handleApprove ~ walletInfo:', walletInfo);
    let paramsData = {} as EthTxParams;
    if (gasInfo && walletInfo) {
      paramsData = {
        data: {
          chainId: approveToken.chainId,
          type: 2, // EIP-1559; Type 2
          to: approveToken.tokenAddress,
          nonce: gasInfo.nonce,
          gasLimit: gasInfo.gasLimit,
          maxPriorityFeePerGas: util.parseUnits(gasInfo.maxPriorityFeePerGas, 9),
          maxFeePerGas: util.parseUnits(gasInfo.maxFeePerGas, 9)
        },
        privateKey: walletInfo.privateKey as string
      };
      paramsData.data.value = '0';
      paramsData.data.data = approveData;
      const sendTx = await walletInfo.wallet.signTransaction(paramsData);
      const res = await handleTxSend({
        walletId: current.walletId,
        chainId: approveToken.chainId,
        txData: sendTx
      });
      console.log('🚀 ~ file: Transfer.tsx:87 ~ handleNext ~ res:', res);
      setIsOpen(true);
      if (res.code === 0) {
        handleApproveClose();
        setMessage(t('nav.dosuccess'));
        setSeverity('success');
        reload();
      } else {
        setMessage(res.message);
        setSeverity('error');
      }
    }
  };
  const handleBarClose = () => {
    setIsOpen(false);
  };
  return (
    <Box>
      <BootstrapDialog
        fullWidth={true}
        onClose={handleApproveClose}
        aria-labelledby="customized-dialog-title"
        open={isApprove}>
        <DialogTitle sx={{ m: 0, p: 2 }} id="jutkey-customized-dialog-title">
          {t('swap.authorization')}
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleApproveClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: (theme) => theme.palette.grey[500]
          }}>
          <CloseIcon />
        </IconButton>
        <DialogContent dividers /* sx={{ height: '50vh' }} */>
          <Stack direction="row" alignItems="center" justifyContent="center">
            {approveToken.logoUrl ? (
              <Avatar src={approveToken.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
            ) : (
              <Avatar sx={{ width: 30, height: 30 }}>
                <ImageIcon fontSize="small" />
              </Avatar>
            )}
            <Typography variant="body2" sx={{ ml: 1 }}>
              {approveToken.symbol}
            </Typography>
            <Typography variant="body2" sx={{ ml: 1 }}>
              {t('swap.request')}
            </Typography>
            <Tooltip title={approveToken.tokenAddress} placement="bottom">
              <IconButton
                aria-label="ContentCopyIcon"
                onClick={() => {
                  setIsOpen(true);
                  setMessage(t('login.cody'));
                  setSeverity('success');
                  util.copyToClipboard(approveToken.tokenAddress);
                }}
                size="small">
                <ContentCopyIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Stack>
          <Stack direction="row" justifyContent="center" mb={2}>
            <Button onClick={handleOpenNesting}>{t('swap.verify')}</Button>
          </Stack>
          {!isNext ? (
            <Box>
              <InputLabel
                htmlFor="outlined-adornment-count"
                required
                sx={{ mb: 1, display: 'flex', alignItems: 'center' }}
                error={amountHelper ? amountHelper.boo : false}>
                <Typography component="span" mx={1} variant="body2">
                  {t('swap.constom')}
                </Typography>
                <Tooltip title={t('swap.tip')} placement="bottom">
                  <HelpIcon fontSize="small" color="action" sx={{ cursor: 'pointer' }} />
                </Tooltip>
              </InputLabel>
              <TextField
                id="input-with-icon-textfield-select"
                type="number"
                required
                fullWidth
                value={amountIn}
                onChange={handleAmountIn}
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
                      <IconButton onClick={handleMaximum}>
                        <Typography variant="body2">{t('assets.maximum')}</Typography>
                      </IconButton>
                    </InputAdornment>
                  )
                }}
                variant="outlined"
                error={amountHelper ? amountHelper.boo : false}
              />
              {amountHelper ? (
                <>
                  {amountHelper.text && amountHelper.boo ? (
                    <FormHelperText error={amountHelper.boo}>{amountHelper.text}</FormHelperText>
                  ) : (
                    <FormHelperText error={amountHelper.boo}>{amountHelper.text}</FormHelperText>
                  )}
                </>
              ) : (
                ''
              )}
            </Box>
          ) : (
            <Box>
              <Box bgcolor={(theme) => theme.palette.surfaceDim.main} p={2} borderRadius={2} mb={2}>
                <Stack direction="row" alignItems="center" justifyContent="space-between">
                  <Typography variant="body2" fontWeight="bold">
                    {t('swap.pay')}
                  </Typography>
                  <Button onClick={handleOpenEdit}>{t('swap.edit')}</Button>
                </Stack>
                <Stack direction="row" alignItems="center">
                  <Typography variant="body2" fontWeight="bold">
                    {amountIn}
                  </Typography>
                  <Typography variant="body2" ml={1} fontWeight="bold">
                    {approveToken.symbol}
                  </Typography>
                </Stack>
              </Box>
              {gasInfo ? (
                <>
                  <Typography variant="body2" mb={2} fontWeight="bold">
                    {t('swap.estimated')}
                  </Typography>
                  <Stack direction="row" mb={1}>
                    <Typography component="span" variant="body2">
                      {t('swap.max')}:
                    </Typography>
                    <Typography variant="body2" mx={1}>
                      {gasInfo.maxFeePerGas}
                    </Typography>
                    <Tooltip title={t('swap.trade')} placement="bottom">
                      <HelpIcon fontSize="small" color="action" sx={{ cursor: 'pointer' }} />
                    </Tooltip>
                  </Stack>
                  <Stack direction="row" mb={1}>
                    <Typography component="span" variant="body2">
                      {t('swap.priority')}:
                    </Typography>
                    <Typography variant="body2" mx={1}>
                      {gasInfo.maxPriorityFeePerGas}
                    </Typography>
                    <Tooltip title={t('swap.miner')} placement="bottom">
                      <HelpIcon fontSize="small" color="action" sx={{ cursor: 'pointer' }} />
                    </Tooltip>
                  </Stack>
                  <Stack direction="row" mb={1}>
                    <Typography variant="body2" mb={1}>
                      {t('swap.gas')}:
                    </Typography>
                    <Typography variant="body2" mx={1}>
                      {gasInfo.gasLimit}
                    </Typography>
                  </Stack>
                </>
              ) : (
                ''
              )}
            </Box>
          )}
          <Box my={2}>
            <Accordion expanded={expanded === 'detail'} onChange={handleDetailChange('detail')}>
              <AccordionSummary aria-controls="panel2d-content" id="panel2d-header">
                <Typography variant="body2">{t('swap.detail')}</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Stack direction="row" alignItems="center" mb={1}>
                  <DescriptionIcon color="action" fontSize="small" />
                  <Typography variant="body2" component="span" mx={1}>
                    {t('swap.data')}
                  </Typography>
                </Stack>
                <Stack direction="row" alignItems="center" mb={1}>
                  <Typography variant="body2" component="span">
                    {t('swap.function')}:
                  </Typography>
                  <Typography variant="body2" component="span" mx={1}>
                    Approve
                  </Typography>
                </Stack>
                {approveData ? (
                  <Typography variant="body2" sx={{ wordBreak: 'break-all' }}>
                    {approveData}
                  </Typography>
                ) : (
                  ''
                )}
              </AccordionDetails>
            </Accordion>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleApproveClose}>{t('login.reject')}</Button>
          {isNext ? (
            <Button onClick={handleApprove} variant="filled">
              {t('swap.approve')}
            </Button>
          ) : (
            <Button onClick={handleApproveNext} variant="filled">
              {t('login.next')}
            </Button>
          )}
        </DialogActions>
      </BootstrapDialog>
      <Dialog fullWidth={true} aria-labelledby="customized-dialog-nesting" open={isNesting}>
        <DialogContent>
          <Typography variant="body2" fontWeight="bold" mb={1}>
            {t('swap.third')}
          </Typography>
          <Typography variant="body2" mb={2} sx={{ color: (theme) => theme.palette.outlineVariant.main }}>
            {t('swap.protect')}
          </Typography>
          <Typography variant="body2" mb={0.5}>
            {t('swap.contract')}
          </Typography>
          <Box border={1} borderColor={(theme) => theme.palette.outlineVariant.main} borderRadius={2} p={2} mb={3}>
            <Stack direction="row">
              {approveToken.logoUrl ? (
                <Avatar src={approveToken.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
              ) : (
                <Avatar sx={{ width: 30, height: 30 }}>
                  <ImageIcon fontSize="small" />
                </Avatar>
              )}
              <Stack direction="row" alignItems="center" flexGrow={1} justifyContent="space-between" ml={2}>
                <Box>
                  <Typography variant="body2">{approveToken.symbol}</Typography>
                  <Typography variant="body2">{approveToken.tokenAddress}</Typography>
                </Box>
                <Tooltip title={approveToken.tokenAddress} placement="bottom">
                  <IconButton
                    aria-label="ContentCopyIcon"
                    onClick={() => {
                      setIsOpen(true);
                      setMessage(t('login.cody'));
                      setSeverity('success');
                      util.copyToClipboard(approveToken.tokenAddress);
                    }}
                    size="small">
                    <ContentCopyIcon fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Stack>
            </Stack>
          </Box>
          <Typography variant="body2" mb={0.5}>
            {t('swap.upperLimit')}
          </Typography>
          <Box border={1} borderColor={(theme) => theme.palette.outlineVariant.main} borderRadius={2} p={2}>
            <Stack direction="row" alignItems="center" flexGrow={1} justifyContent="space-between">
              <Typography variant="body2">{routeAddress}</Typography>
              <Tooltip title={routeAddress} placement="bottom">
                <IconButton
                  aria-label="ContentCopyIcon"
                  onClick={() => {
                    setIsOpen(true);
                    setMessage(t('login.cody'));
                    setSeverity('success');
                    util.copyToClipboard(routeAddress);
                  }}
                  size="small">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Tooltip>
            </Stack>
          </Box>
        </DialogContent>
        <DialogActions sx={{ justifyContent: 'center' }}>
          <Button onClick={handleNestingClose} variant="filled" sx={{ width: '50%' }} size="large">
            {t('swap.understand')}
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={isOpen}
        autoHideDuration={2000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity={severity as any} sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default SwapApprove;
