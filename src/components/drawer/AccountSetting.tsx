import { AccountItem, ChainType, LoginData, UidData, WalletInfo, WalletItem, WalletList } from '@/dataType';
import ethers from '@/plugins/chain/ethers';
import { handleGenerateAccount } from '@/plugins/chain/wallet';
import keyring from '@/plugins/keyring';
import {
  handleAllChains,
  handleCheckWallet,
  handleGetuid,
  handlePostLogin,
  handleWalletCreate
} from '@/plugins/request/api';
import util from '@/plugins/util';
import DoneIcon from '@mui/icons-material/Done';
import {
  Alert,
  Avatar,
  Backdrop,
  Box,
  Button,
  CircularProgress,
  IconButton,
  Menu,
  MenuItem,
  Snackbar,
  Typography
} from '@mui/material';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';

const randomNum = () => {
  const random = Math.floor(Math.random() * 3) + 1;
  return random;
};
const AccountSetting = () => {
  const [random, setRandom] = useState(1);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [avatarEl, setAvatarEl] = useState<null | HTMLElement>(null);
  const [accountList, setAccountList] = useState<WalletList | null>(null);
  const [walletCurrent, setWalletCurrent] = useState<WalletItem | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState('');
  const openAvatar = Boolean(avatarEl);
  const closeMenu = () => {
    setAvatarEl(null);
  };
  const handleAvatarMenu = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAvatarEl(event.currentTarget);
    const walletData = util.getCache('walletCurrent');
    setWalletCurrent(walletData);
    const accountData = util.getCache(`${walletData!.mnemonic}-${walletData.id}`);
    setAccountList(accountData);
    console.log('🚀 ~ file: AccountSetting.tsx:49 ~ handleAvatarMenu ~ accountData:', accountData);
  };
  const handleSetting = () => {
    navigate('/setting', { replace: true });
    setAvatarEl(null);
  };
  const handleLoginAccount = async (item: WalletItem) => {
    console.log('🚀 ~ file: AccountSetting.tsx:38 ~ handleLoginAccount ~ item:', item);
    setLoading(true);
    closeMenu();
    setLoading(true);
    const res = (await handleGetuid()) as UidData;
    const networkId = res.network_id;
    const { uid, hasher, token } = res;
    const getKeyring = keyring.getKeyring(hasher);
    const privateKey = ethers.hdNode(item!.mnemonic, item.index).privateKey;
    const publicKey = getKeyring.generatePublicKey(privateKey);
    console.log('🚀 ~ file: LoginAccount.tsx:112 ~ handleSubmit ~ publicKey:', publicKey);
    const nodeSign = getKeyring.sign(`LOGIN${parseInt(networkId, 10)}${uid}`, privateKey);
    console.log(nodeSign);
    const params = {
      data: {
        signature: nodeSign,
        pubkey: publicKey!,
        ecosystem: 1
      },
      token
    };
    const loginData = (await handlePostLogin(params)) as LoginData;
    console.log('🚀 ~ file: LoginAccount.tsx:85 ~ handleSubmit ~ loginData:', loginData);
    const walletId = util.generateWalletId(publicKey!);
    const data = await handleCheckWallet({ walletId });
    console.log('🚀 ~ file: LoginAccount.tsx:141 ~ handleSubmit ~ data:', data);
    const { account } = loginData!;
    const loginAccount: AccountItem = {
      id: item!.id,
      selectId: walletCurrent!.id,
      index: item!.index,
      privateKey,
      mnemonic: item!.mnemonic,
      name: item!.name,
      password: item!.password,
      publicKey: publicKey!,
      networkId: Number(networkId),
      account: account,
      keyId: loginData.key_id,
      walletId
    };
    util.setCache('current', loginAccount);
    util.setCache('hasher', hasher);
    util.setCacheToken('token', loginData.token);
    const accountData = util.getCache(`${walletCurrent!.mnemonic}-${walletCurrent!.id}`);
    accountData.map((ele: WalletItem) => {
      if (ele.id === item.id) {
        ele.isLogin = true;
      } else {
        ele.isLogin = false;
      }
      return ele;
    });
    util.setCache(`${walletCurrent!.mnemonic}-${walletCurrent!.id}`, accountData);
    if (data) {
      navigate('/', { replace: true });
    } else {
      const allChain = await handleAllChains('all_chains');
      const obj = allChain!.find((item: ChainType) => item.name === 'IBAX Network');
      const arrInfos = await handleGenerateAccount(allChain!, item!.index, item!.mnemonic);
      console.log('🚀 ~ file: LoginAccount.tsx:111 ~ handleSubmit ~ arrInfos:', arrInfos);
      const addresses = arrInfos.map((item: WalletInfo) => {
        return {
          chainId: item.chainId!,
          address: item.address
        };
      });
      addresses.unshift({
        chainId: Number(obj!.chainId),
        address: account
      });
      const createData = await handleWalletCreate({ addresses, walletId });
      if (createData.code === 0) {
        navigate('/', { replace: true });
      } else {
        setIsOpen(true);
        setMessage(createData.message);
      }
    }
    setLoading(false);
    navigate('/', { replace: true });
    setLoading(false);
  };
  useEffect(() => {
    setRandom(randomNum());
  }, []);
  const handleBarClose = () => {
    setIsOpen(false);
  };
  return (
    <>
      <IconButton
        onClick={handleAvatarMenu}
        sx={{
          textTransform: 'capitalize',
          ml: 2
        }}>
        <Avatar
          alt="My Avatar"
          sx={{
            width: 30,
            height: 30,
            fontSize: 14
          }}>
          <Avatar src={`/avatar-${random}.png`} />
        </Avatar>
      </IconButton>
      <Menu
        id="avatar-menu"
        anchorEl={avatarEl}
        open={openAvatar}
        onClose={closeMenu}
        MenuListProps={{
          'aria-labelledby': 'basic-button'
        }}>
        <Box sx={{ maxHeight: '200px', width: '250px', overflowY: 'auto' }}>
          {accountList
            ? accountList.map((item: WalletItem) => {
                return (
                  <Box key={item.id}>
                    {item.isLogin ? (
                      <MenuItem key={item.id} sx={{ display: 'flex', alignItems: 'center', minWidth: '250px' }}>
                        <Box mr={1} width={25}>
                          <DoneIcon color="success"></DoneIcon>
                        </Box>
                        <Typography
                          variant="body2"
                          mr={1}
                          sx={{
                            maxWidth: '180px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                          {item.name}
                        </Typography>
                      </MenuItem>
                    ) : item.isShow ? (
                      <MenuItem
                        key={item.id}
                        sx={{ display: 'flex', alignItems: 'center', minWidth: '200px' }}
                        onClick={() => {
                          handleLoginAccount(item);
                        }}>
                        <Box mr={1} width={25}></Box>
                        <Typography
                          variant="body2"
                          mr={1}
                          sx={{
                            maxWidth: '180px',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            whiteSpace: 'nowrap'
                          }}>
                          {item.name}
                        </Typography>
                      </MenuItem>
                    ) : (
                      ''
                    )}
                  </Box>
                );
              })
            : ''}
        </Box>
        <MenuItem>
          <Button variant="outlined" sx={{ width: '100%', mt: 3 }} onClick={handleSetting}>
            {t('nav.manage')}
          </Button>
        </MenuItem>
      </Menu>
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
    </>
  );
};

export default AccountSetting;
