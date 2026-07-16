import PasswordCheck from '@/components/password/PasswordCheck';
import { AccountItem, WalletInfo, WalletItem } from '@/dataType';
import { handleGenerateAccount } from '@/plugins/chain/wallet';
import { handleAllChains } from '@/plugins/request/api';
import util from '@/plugins/util';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { Alert, Box, Button, IconButton, Snackbar, Stack, Typography } from '@mui/material';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import AccordionList from './components/AccordionList';
import AccountManage from './components/AccountManage';
import ChangeLanguage from './components/ChangeLanguage';
import ChangePassword from './components/ChangePassword';

export const Component = () => {
  const { t } = useTranslation();
  /*  const { title } = useLoaderData() as any; */
  const [chainInfos, setChainInfos] = useState<WalletInfo[]>([]);
  const [isMnemonic, setIsMnemonic] = useState(false);
  const [isCheck, setIsCheck] = useState(false);
  const [mark, setMark] = useState<'mnemonic' | 'private'>('mnemonic');
  const [isOpen, setIsOpen] = useState(false);
  const passwordRef = useRef();
  const [current, setCurrent] = useState<AccountItem | null>(null);
  const navigate = useNavigate();
  const [tip, setTip] = useState(t('login.cody'));
  const handleSuccess = () => {
    setIsOpen(true);
    setTip(t('manage.success'));
  };
  const handleSnackbarClose = () => {
    setIsOpen(false);
    if (passwordRef.current) {
      const objChild = passwordRef.current as any;
      objChild.handleCancel();
    }
  };
  const handleGenerateAll = useCallback(async () => {
    const allChain = await handleAllChains('all_chains');
    const walletData = util.getCache('current');
    setCurrent(walletData);
    const arrInfos = await handleGenerateAccount(allChain!, walletData!.index, walletData!.mnemonic);
    console.log('🚀 ~ file: Setting.tsx:44 ~ handleGenerateAll ~ arrInfos:', arrInfos);
    setChainInfos(arrInfos);
  }, []);
  const handleClose = () => {
    setIsCheck(false);
  };
  const handleConfirm = () => {
    setIsCheck(false);
    if (mark === 'mnemonic') {
      setIsMnemonic(true);
      return false;
    }
    if (mark === 'private') {
      // setIsPrivate(true);
      return false;
    }
  };
  const handleExit = () => {
    util.removeCacheToken('token');
    const walletData = util.getCache('walletCurrent');
    console.log('🚀 ~ file: Setting.tsx:64 ~ handleExit ~ walletData:', walletData);
    const accountWallet = util.getCache(`${walletData!.mnemonic}-${walletData!.id}`);
    console.log('🚀 ~ file: Setting.tsx:67 ~ handleExit ~ accountWallet:', accountWallet);
    const accountData = accountWallet!.map((item: WalletItem, index: number) => {
      if (index === 0) {
        item.isLogin = true;
      } else {
        item.isLogin = false;
      }
      return item;
    });
    util.setCache(`${walletData!.mnemonic}-${walletData!.id}`, accountData);
    navigate('/login', { replace: true });
  };
  /*   useEffect(() => {
    document.title = t(title);
  }, [t, title]); */
  useEffect(() => {
    handleGenerateAll();
  }, [handleGenerateAll]);
  const handleShowMnemonic = () => {
    setMark('mnemonic');
    if (!isCheck && !isMnemonic) {
      setIsCheck(true);
    }
    if (isMnemonic) {
      setIsMnemonic(false);
    }
  };
  return (
    <Box>
      <Typography variant="h5" mb={3}>
        {t('nav.manage')}
      </Typography>
      <AccountManage></AccountManage>
      <Box mb={3}>
        <ChangePassword ref={passwordRef} success={handleSuccess}></ChangePassword>
      </Box>
      {current && current.mnemonic ? (
        <Box mb={2}>
          <Typography variant="h6" mb={1}>
            {t('manage.phrase')}
          </Typography>
          <Typography variant="body2" mb={2}>
            {t('manage.custody')}
          </Typography>
          {isMnemonic ? (
            <Stack direction="row">
              <Alert severity="success" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                {current.mnemonic}
                <IconButton
                  aria-label="ContentCopyIcon"
                  onClick={() => {
                    setIsOpen(true);
                    util.copyToClipboard(current.mnemonic);
                    setTip(t('login.cody'));
                  }}
                  size="small">
                  <ContentCopyIcon fontSize="small" />
                </IconButton>
              </Alert>
            </Stack>
          ) : (
            ''
          )}
          <Stack direction="row">
            <Button variant="filled" onClick={handleShowMnemonic}>
              {isMnemonic ? t('manage.hide') : t('manage.show')}
            </Button>
          </Stack>
        </Box>
      ) : (
        ''
      )}
      <AccordionList chainInfos={chainInfos}></AccordionList>
      <Box mb={2}>
        <Typography variant="h6" mb={1}>
          {t('manage.language')}
        </Typography>
        <Typography variant="body2" mb={2}>
          {t('manage.select')}
        </Typography>
        <ChangeLanguage></ChangeLanguage>
      </Box>
      <Box mb={2}>
        <Typography variant="h6" mb={1}>
          {t('manage.help')}
        </Typography>
        <Typography variant="body2" mb={2}>
          {t('manage.user')}
        </Typography>
      </Box>
      <Box mb={2}>
        <Typography variant="h6" mb={1}>
          {t('manage.about')}
        </Typography>
        <Typography variant="body2" mb={2}>
          {t('manage.open')}
        </Typography>
      </Box>
      <Box>
        <Button variant="filled" sx={{ width: '20%', mt: 1 }} onClick={handleExit}>
          {t('nav.exit')}
        </Button>
      </Box>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={isOpen}
        onClose={handleSnackbarClose}
        autoHideDuration={3000}>
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          {tip}
        </Alert>
      </Snackbar>
      <PasswordCheck isCheck={isCheck} close={handleClose} confirm={handleConfirm}></PasswordCheck>
    </Box>
  );
};
