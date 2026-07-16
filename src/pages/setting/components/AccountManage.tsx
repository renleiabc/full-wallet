import { ChangeEvent, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, Box, Button, FormControl, List, ListItem, Snackbar, Stack, TextField, Typography } from '@mui/material';
import { HelperType, WalletItem, WalletList } from '@/dataType';
import util from '@/plugins/util';

const AccountManage = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [isAdd, setIsAdd] = useState(false);
  const [name, setName] = useState('');
  const [nameHelper, setNameHelper] = useState<HelperType | null>(null);
  const [accountList, setAccountList] = useState<WalletList | null>(null);
  const [walletCurrent, setWalletCurrent] = useState<WalletItem | null>(null);
  const handleVerifyName = useCallback(
    (value: string) => {
      const str = value.trim();
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('assets.inputName'),
          boo: true
        };
        setNameHelper(helperData);
        return false;
      } /* if (str.length > 20) {
        const helperData: HelperType = {
          text: t('assets.nameLength'),
          boo: true
        };
        setNameHelper(helperData);
        return false;
      } */ else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setNameHelper(helperData);
        return true;
      }
    },
    [t]
  );
  const handleChangeName = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setName(value);
    handleVerifyName(value);
  };
  const handleAddAccount = () => {
    if (isAdd) {
      setIsOpen(true);
    } else {
      setIsAdd(true);
    }
  };
  const handleConfirm = async () => {
    const boo = handleVerifyName(name);
    if (boo) {
      const item = accountList![accountList!.length - 1];
      console.log('🚀 ~ file: AccountManage.tsx:55 ~ handleConfirm ~ item:', item);
      const obj = {
        id: util.uuid(),
        index: item.index + 1,
        name,
        mnemonic: item.mnemonic,
        password: item.password,
        isShow: true,
        isLogin: false
      };
      accountList!.push(obj);
      setAccountList(() => {
        return [...accountList!];
      });
      util.setCache(`${walletCurrent!.mnemonic}-${walletCurrent!.id}`, accountList);
      setIsAdd(false);
      setName('');
    }
  };
  const handleBarClose = (_event: React.SyntheticEvent | Event, reason?: string) => {
    if (reason === 'clickaway') {
      return;
    }
    setIsOpen(false);
  };
  useEffect(() => {
    const walletData = util.getCache('walletCurrent');
    setWalletCurrent(walletData);
    const accountData = util.getCache(`${walletData!.mnemonic}-${walletData!.id}`);
    setAccountList(accountData);
  }, []);
  const handleCloseAccount = (id: string) => {
    console.log('🚀 ~ file: AccountManage.tsx:90 ~ handleCloseAccount ~ id:', id);
    const accountData = accountList!.map((item: WalletItem) => {
      if (item.id === id) {
        item.isShow = false;
      }
      return item;
    });
    setAccountList(() => {
      return [...accountData!];
    });
    util.setCache(`${walletCurrent!.mnemonic}-${walletCurrent!.id}`, accountData);
  };
  const handleContinueAccount = (id: string) => {
    console.log('🚀 ~ file: AccountManage.tsx:93 ~ handleContinueAccount ~ id:', id);
    const accountData = accountList!.map((item: WalletItem) => {
      if (item.id === id) {
        item.isShow = true;
      }
      return item;
    });
    setAccountList(() => {
      return [...accountData!];
    });
    util.setCache(`${walletCurrent!.mnemonic}-${walletCurrent!.id}`, accountData);
  };
  return (
    <Box mb={3}>
      <Typography variant="h6" mb={1}>
        {t('login.loacl')}
      </Typography>
      <Typography variant="body2" mb={3}>
        {t('login.now')}
      </Typography>
      <List sx={{ maxHeight: '300px', overflowY: 'auto', width: { md: '30%', sm: '100%' } }}>
        {accountList
          ? accountList.map((item: WalletItem) => {
              return (
                <ListItem key={item.id} sx={{ mb: 2, p: 0 }}>
                  <Typography flex={1}>{item.name}</Typography>
                  {item.isLogin ? (
                    <Button variant="outlined" disabled>
                      {t('manage.current')}
                    </Button>
                  ) : item.isShow ? (
                    <Button
                      variant="outlined"
                      onClick={() => {
                        handleCloseAccount(item.id);
                      }}>
                      {t('manage.close')}
                    </Button>
                  ) : (
                    <Button
                      variant="filled"
                      onClick={() => {
                        handleContinueAccount(item.id);
                      }}>
                      {t('manage.use')}
                    </Button>
                  )}
                </ListItem>
              );
            })
          : ''}
      </List>
      {isAdd ? (
        <FormControl sx={{ width: { md: '30%', sm: '100%' }, display: 'block', mb: 1 }}>
          <Stack direction="row" alignItems="center">
            <TextField
              placeholder={t('assets.inputName')}
              size="small"
              fullWidth
              autoComplete="off"
              value={name}
              variant="standard"
              onChange={handleChangeName}
              error={nameHelper ? nameHelper.boo : false}
              helperText={nameHelper ? nameHelper.text : ''}
            />
            <Button variant="outlined" sx={{ mx: 1 }} onClick={handleConfirm}>
              {t('login.confirm')}
            </Button>
          </Stack>
        </FormControl>
      ) : (
        ''
      )}
      <Box>
        <Button variant="filled" onClick={handleAddAccount}>
          {t('manage.add')}
        </Button>
      </Box>
      <Snackbar
        open={isOpen}
        autoHideDuration={3000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity="warning" sx={{ width: '100%' }}>
          {t('manage.create')}
        </Alert>
      </Snackbar>
    </Box>
  );
};
export default AccountManage;
