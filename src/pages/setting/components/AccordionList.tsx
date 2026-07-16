import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Typography,
  Stack,
  IconButton,
  Snackbar,
  Alert
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { SyntheticEvent, useState, memo } from 'react';
import { WalletInfo } from '@/dataType';
import util from '@/plugins/util';
import { useTranslation } from 'react-i18next';

const AccordionList = ({ chainInfos }: { chainInfos: WalletInfo[] }) => {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState<string | false>(false);
  const [walletInfo, setWalletInfo] = useState<WalletInfo | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const handleChange = (panel: string, item: WalletInfo) => {
    return (_event: SyntheticEvent, isExpanded: boolean) => {
      setExpanded(isExpanded ? panel : false);
      setWalletInfo(item);
    };
  };
  const handleBarClose = (_event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setIsOpen(false);
  };
  const handleNavigator = (type: string) => {
    if (type === 'privateKey') {
      util.copyToClipboard(walletInfo!.privateKey);
      setIsOpen(true);
    } else {
      util.copyToClipboard(walletInfo!.address);
      setIsOpen(true);
    }
  };
  return (
    <Box sx={{ maxHeight: '300px', overflowY: 'auto', width: { md: '50%', sm: '100%' }, mb: 3 }}>
      <Typography variant="h6" mb={1}>
        {t('manage.private')}
      </Typography>
      <Typography variant="body2" mb={2}>
        {t('manage.custodyKey')}
      </Typography>
      {chainInfos.length
        ? chainInfos.map((item: WalletInfo, index) => {
            return (
              <Accordion
                expanded={expanded === `panel${index}`}
                onChange={handleChange(`panel${index}`, item)}
                key={index}>
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel1bh-content-${index}`}
                  id={`panel1bh-header-${index}`}>
                  <Typography sx={{ width: '33%', flexShrink: 0 }}>{item.name}</Typography>
                  {item.segwitName ? <Typography sx={{ color: 'text.secondary' }}>{item.segwitName}</Typography> : ''}
                </AccordionSummary>
                {walletInfo ? (
                  <AccordionDetails>
                    <Stack direction="row" alignItems="center" sx={{ wordBreak: 'break-word' }}>
                      <Typography mr={1} flexShrink={0}>
                        privateKey:
                      </Typography>
                      <Typography>{walletInfo.privateKey}</Typography>
                      <IconButton
                        aria-label="ContentCopyIcon"
                        onClick={() => {
                          handleNavigator('privateKey');
                        }}
                        size="small">
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Stack>
                    {/*  <Stack direction="row" alignItems="center">
                      <Typography mr={1}>address:</Typography>
                      <Typography>{walletInfo.address}</Typography>
                      <IconButton
                        aria-label="ContentCopyIcon"
                        onClick={() => {
                          handleNavigator('address');
                        }}
                        size="small">
                        <ContentCopyIcon fontSize="small" />
                      </IconButton>
                    </Stack> */}
                  </AccordionDetails>
                ) : (
                  ''
                )}
              </Accordion>
            );
          })
        : ''}
      <Snackbar
        open={isOpen}
        autoHideDuration={6000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity="success" sx={{ width: '100%' }}>
          {t('login.cody')}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default memo(AccordionList);
