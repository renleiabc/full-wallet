import { AccountItem, ChainType, HelperType, WalletInfo, WalletItem, WalletList } from '@/dataType';
import { useDebounce } from '@/hooks';
import ethers from '@/plugins/chain/ethers';
import { handleGenerateAccount } from '@/plugins/chain/wallet';
import keyring from '@/plugins/keyring';
import { handleAllChains, handleCheckWallet, handleSyncAddresses, handleWalletCreate } from '@/plugins/request/api';
import util from '@/plugins/util';
import {
  Alert,
  Backdrop,
  Box,
  Button,
  CircularProgress,
  ListItemText,
  Snackbar,
  Stack,
  TextField
} from '@mui/material';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import type { SelectChangeEvent } from '@mui/material/Select';
import Select from '@mui/material/Select';
import { ChangeEvent, memo, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const LoginAccount = ({ change }: { change: (_num: number, _boo: boolean) => void }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [value, setValue] = useState('');
  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [type, setType] = useState('text');
  const [nameHelper, setNameHelper] = useState<HelperType | null>(null);
  const [passwordHelper, setPasswordHelper] = useState<HelperType | null>(null);
  const [selectWallet, setSelectWallet] = useState<WalletItem>();
  const [walletList, setWalletList] = useState<WalletList>(util.getCache('walletList') || []);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const handleVerifyName = useCallback(
    (value: string) => {
      const str = value.trim();
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('login.select'),
          boo: true
        };
        setNameHelper(helperData);
        return false;
      } else {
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
  const handleNameChange = (event: SelectChangeEvent) => {
    const { value } = event.target;
    console.log('🚀 ~ file: LoginAccount.tsx:40 ~ handleNameChange ~ value:', value);
    setValue(value);
    const wallet = walletList.find((item: WalletItem) => {
      return item.id === value;
    });
    setSelectWallet(wallet!);
    setName(wallet!.name);
    handleVerifyName(wallet!.name);
  };
  const handleVerifyPassword = useCallback(
    (value: string) => {
      const str = value.trim();
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('login.pwEmpty'),
          boo: true
        };
        setPasswordHelper(helperData);
        return false;
      } else if (str !== selectWallet!.password) {
        const helperData: HelperType = {
          text: t('login.incorrect'),
          boo: true
        };
        setPasswordHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setPasswordHelper(helperData);
        return true;
      }
    },
    [selectWallet, t]
  );
  const handleSubmit = async (event: { preventDefault: () => void }) => {
    event.preventDefault();
    try {
      console.log(selectWallet);
      const checkName = handleVerifyName(name);
      const checkPassword = handleVerifyPassword(password);
      if (checkName && checkPassword) {
        console.log(name, password);
        setLoading(true);
        const getKeyring = keyring.getKeyring();
        const privateKey = ethers.hdNode(selectWallet!.mnemonic).privateKey;
        const publicKey = getKeyring.generatePublicKey(privateKey);
        const walletId = util.generateWalletId(publicKey);
        const data = await handleCheckWallet({ walletId });
        const keyId = getKeyring.publicToID(publicKey);
        const account = keyring.addressString(keyId);
        const loginAccount: AccountItem = {
          id: selectWallet!.id,
          selectId: selectWallet!.id,
          index: selectWallet!.index,
          privateKey,
          mnemonic: selectWallet!.mnemonic,
          name: selectWallet!.name,
          password: selectWallet!.password,
          publicKey,
          account,
          keyId,
          walletId
        };
        util.setCache('current', loginAccount);
        util.setCache('walletCurrent', selectWallet);
        if (data) {
          const allChain = await handleAllChains('all_chains');
          const obj = allChain!.find((item: ChainType) => item.name === 'IBAX Network');
          console.log('🚀 ~ file: LoginAccount.tsx:136 ~ handleSubmit ~ obj:', obj);
          const walletInfo = await handleGenerateAccount(allChain!, selectWallet!.index, selectWallet!.mnemonic);
          console.log('🚀 ~ file: LoginAccount.tsx:208 ~ handleTestCode ~ walletInfo:', walletInfo);
          const addresses = walletInfo.map((item: WalletInfo) => {
            return {
              chainId: item.chainId!,
              address: item.address
            };
          });
          if (obj) {
            addresses.unshift({
              chainId: Number(obj!.chainId),
              address: account
            });
          }
          const syncAddresses = await handleSyncAddresses({ addresses, walletId });
          if (syncAddresses.code === 0) {
            if (selectWallet?.mnemonic) {
              const selectMnemonic = util.getCache(`${selectWallet?.mnemonic}-${selectWallet.id}`);
              if (!selectMnemonic) {
                util.setCache(`${selectWallet?.mnemonic}-${selectWallet.id}`, [selectWallet]);
              }
            }
            util.setCacheToken('token', 'token');
            navigate('/', { replace: true });
          } else {
            setIsOpen(true);
            setMessage(syncAddresses.message);
          }
        } else {
          const allChain = await handleAllChains('all_chains');
          const obj = allChain!.find((item: ChainType) => item.name === 'IBAX Network');
          const arrInfos = await handleGenerateAccount(allChain!, selectWallet!.index, selectWallet!.mnemonic);
          console.log('🚀 ~ file: LoginAccount.tsx:111 ~ handleSubmit ~ arrInfos:', arrInfos);
          const addresses = arrInfos.map((item: WalletInfo) => {
            return {
              chainId: item.chainId!,
              address: item.address
            };
          });
          if (obj) {
            addresses.unshift({
              chainId: Number(obj!.chainId),
              address: account
            });
          }
          const createData = await handleWalletCreate({ addresses, walletId });
          if (createData.code === 0) {
            if (selectWallet?.mnemonic) {
              const selectMnemonic = util.getCache(`${selectWallet?.mnemonic}-${selectWallet.id}`);
              if (!selectMnemonic) {
                util.setCache(`${selectWallet?.mnemonic}-${selectWallet.id}`, [selectWallet]);
              }
            }
            util.setCacheToken('token', 'token');
            navigate('/', { replace: true });
          } else {
            setIsOpen(true);
            setMessage(createData.message);
          }
        }
        setLoading(false);
      }
    } catch (error) {
      setLoading(false);
    }
  };
  const handleCreateAccount = () => {
    change(2, false);
  };

  const handleChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setType('password');
    setPassword(event.target.value);
    handleVerifyPassword(value);
  };
  const handleImportAccount = () => {
    change(3, true);
  };
  useEffect(() => {
    const handleStorageAccountList = () => {
      const walletList = util.getCache('walletList') || [];
      if (walletList.length) {
        setValue(walletList[0].id);
        setSelectWallet(walletList[0]);
        setName(walletList[0]!.name);
        setWalletList(walletList);
      }
    };
    handleStorageAccountList();
  }, []);
  const handleBarClose = () => {
    setIsOpen(false);
  };
  /*   const handleTestCode = async () => {
    console.log(selectWallet!.index, selectWallet!.mnemonic);
    const allChain = await handleAllChains('all_chains');
    console.log('🚀 ~ file: LoginAccount.tsx:198 ~ handleTestCode ~ allChain:', allChain);
    const arrChain = allChain?.filter((item: ChainType) => item.chainId === 0);
    console.log('🚀 ~ file: LoginAccount.tsx:200 ~ handleTestCode ~ arrChain:', arrChain);
    const walletInfo = await handleGenerateAccount(arrChain!, selectWallet!.index, selectWallet!.mnemonic);
    console.log('🚀 ~ file: LoginAccount.tsx:208 ~ handleTestCode ~ walletInfo:', walletInfo);
    const addresss = walletInfo.map((item: WalletInfo) => {
      return {
        chainId: item.chainId!,
        address: item.address
      };
    });
    console.log('🚀 ~ file: LoginAccount.tsx:215 ~ addresss ~ addresss:', addresss);
  }; */
  const handleDeSumbit = useDebounce(handleSubmit, 1000);

  return (
    <Box>
      <FormControl sx={{ minWidth: 120, width: '100%', mb: 3 }} error={nameHelper ? nameHelper.boo : false}>
        <InputLabel id="name-select-helper-label">{t('login.name')}</InputLabel>
        <Select
          labelId="name-select-helper-label"
          id="name-simple-select-helper"
          value={value}
          label={`${t('login.name')}`}
          onChange={handleNameChange}
          renderValue={(selected) => {
            const account = walletList.find((item: WalletItem) => {
              return item.id === selected;
            });
            return account!.name;
          }}>
          {walletList.length ? (
            walletList.map((item: WalletItem) => {
              return (
                <MenuItem value={item.id} key={item.id} sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <ListItemText primary={item.name}></ListItemText>
                </MenuItem>
              );
            })
          ) : (
            <MenuItem value={0} disabled>
              <em className="text-sm">{t('login.no')}</em>
            </MenuItem>
          )}
        </Select>
        {nameHelper ? <FormHelperText>{nameHelper.text}</FormHelperText> : ''}
      </FormControl>
      <FormControl sx={{ minWidth: 120, width: '100%', mb: 8 }}>
        <TextField
          label={t('login.password')}
          onChange={handleChangePassword}
          autoComplete="off"
          variant="outlined"
          color="secondary"
          type={type}
          value={password}
          error={passwordHelper ? passwordHelper.boo : false}
          fullWidth
          helperText={passwordHelper ? passwordHelper.text : ''}
        />
      </FormControl>
      <Stack direction="row" justifyContent="end">
        <Button onClick={handleCreateAccount}>{t('login.account')}</Button>
        <Button onClick={handleImportAccount}>{t('login.import')}</Button>
        <Button variant="filled" onClick={handleDeSumbit} sx={{ ml: 3 }}>
          {t('login.sign')}
        </Button>
      </Stack>
      <Backdrop sx={{ color: '#fff', zIndex: (theme) => theme.zIndex.drawer + 1 }} open={loading}>
        <CircularProgress color="inherit" />
      </Backdrop>
      <Snackbar
        open={isOpen}
        autoHideDuration={3000}
        onClose={handleBarClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}>
        <Alert onClose={handleBarClose} severity="error" sx={{ width: '100%' }}>
          {message}
        </Alert>
      </Snackbar>
    </Box>
  );
};
export default memo(LoginAccount);
