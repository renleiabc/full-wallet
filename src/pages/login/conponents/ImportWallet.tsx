import { Box, Typography, TextField, Button } from '@mui/material';
import { useState, ChangeEvent, useContext } from 'react';
import { useTranslation } from 'react-i18next';
import Snackbar from '@mui/material/Snackbar';
import Alert from '@mui/material/Alert';
import { LoginContext } from './LoginContext';
import bip39 from '@/plugins/chain/bip39';
import util from '@/plugins/util';

const handleNumber = () => {
  const arr = [];
  for (let index = 0; index < 12; index++) {
    arr.push(index + 1);
  }
  return arr;
};
const ImportWallet = () => {
  const { t } = useTranslation();
  const [words, setWords] = useState<string[]>([]);
  const [word, setWord] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [verifyPrivate, setVerifyPrivate] = useState(t('login.privateEmpty'));
  const { change, loginData } = useContext(LoginContext);
  const arrNum = handleNumber();
  const handleChangeWords = (value: string, i: number) => {
    setWord(value);
    setWords(() => {
      words[i] = value;
      return words;
    });
  };
  const handleBlurWords = (index: number) => {
    if (word) {
      const res = word.replace(/^\s+|\s+$/g, '');
      const arrRes = res.split(' ');
      if (arrRes.length === 12) {
        setWords(() => {
          words[index] = '';
          return [...words];
        });
        const arrWords: string[] = [];
        for (let i = 0; i < arrRes.length; i += 1) {
          arrWords[i] = arrRes[i];
        }
        setWords(() => {
          return [...arrWords];
        });
      }
    }
  };
  const handleCancel = () => {
    change(3, true);
  };
  const handleImport = () => {
    const strWords = words.join(' ');
    console.log('🚀 ~ file: ImportWallet.tsx:56 ~ handleImport ~ strWords:', strWords);
    console.log(bip39.verifyMnemonic(strWords));
    const walletList = util.getCache('walletList');
    if (words.length === 0) {
      setVerifyPrivate(t('login.mnemonicEmpty'));
      setIsOpen(true);
    } else if (!bip39.verifyMnemonic(strWords)) {
      setVerifyPrivate(t('login.mnemonicError'));
      setIsOpen(true);
    } else {
      const obj = {
        id: util.uuid(),
        index: 0,
        name: loginData.name,
        mnemonic: strWords,
        password: loginData.password,
        isShow: true,
        isLogin: true
      };
      if (walletList) {
        walletList.push(obj);
        util.setCache('walletList', walletList);
      } else {
        util.setCache('walletList', [obj]);
      }
      change(1);
    }
  };
  const handleSnackbarClose = () => {
    setIsOpen(false);
  };
  return (
    <Box width="100%">
      <Typography variant="h5" mb={2}>
        {t('login.word')}
      </Typography>
      <Typography variant="body2" sx={{ fontSize: { xs: 12, md: 12, lg: 16 }, mb: { xs: 1, md: 2, lg: 3 } }}>
        {t('login.restore')}
      </Typography>

      <Box width="100%">
        <Box display="flex" flexWrap="wrap" justifyContent="space-between" mb={2}>
          {arrNum.map((item: number, index: number) => {
            return (
              <TextField
                autoComplete="off"
                key={item}
                sx={{
                  width: '20%',
                  mx: 1,
                  mb: { xs: 1, md: 1, lg: 2 },
                  fontSize: { xs: 12, md: 12, lg: 16 },
                  '& .MuiInputBase-input': {
                    p: { xs: 0.5, md: 0.5, lg: 1 }
                  }
                }}
                value={words[index] || ''}
                size="small"
                onChange={(event: ChangeEvent<HTMLInputElement>) => {
                  const { value } = event.target;
                  handleChangeWords(value, index);
                }}
                onBlur={() => {
                  handleBlurWords(index);
                }}></TextField>
            );
          })}
        </Box>
      </Box>
      <Box display="flex" justifyContent="space-around">
        <Button variant="filled" sx={{ width: { xs: '45%', md: '25%' } }} onClick={handleCancel}>
          {t('login.cancel')}
        </Button>
        <Button variant="filled" sx={{ width: { xs: '45%', md: '25%' } }} onClick={handleImport}>
          {t('login.start')}
        </Button>
      </Box>
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
        open={isOpen}
        onClose={handleSnackbarClose}
        autoHideDuration={3000}>
        <Alert onClose={handleSnackbarClose} severity="error" variant="filled" sx={{ width: '100%' }}>
          {verifyPrivate}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default ImportWallet;
