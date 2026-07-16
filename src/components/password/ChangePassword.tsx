import {
  Box,
  Stack,
  Button,
  Typography,
  OutlinedInput,
  FormHelperText,
  FormControl,
  InputLabel,
  InputAdornment
} from '@mui/material';
import { useState, ChangeEvent, useCallback, useEffect, useImperativeHandle, forwardRef, Ref } from 'react';
import { AccountItem, AccountList, HelperType } from '@/dataType';
import { useTranslation } from 'react-i18next';
import util from '@/plugins/util';

function isEmptyStringRegex(str: string) {
  return !str || /^\s*$/.test(str);
}
const ChangePassword = (props: { success: () => void }, ref: Ref<unknown> | undefined) => {
  const { t } = useTranslation();
  const { success } = props;
  const [current, setCurrent] = useState<AccountItem | null>(null);
  const [accountList, setAccountList] = useState<AccountList | null>(null);
  const [oldPassword, setOldPassword] = useState('');
  const [oldPasswordHelper, setOldPasswordHelper] = useState<HelperType | null>(null);
  const [newPassword, setNewPassword] = useState('');
  const [newPasswordHelper, setNewPasswordHelper] = useState<HelperType | null>(null);
  const [againPassword, setAgainPassword] = useState('');
  const [againPasswordHelper, setAgainPasswordHelper] = useState<HelperType | null>(null);
  const [type, setType] = useState('text');

  const handleVerifyOldPassword = useCallback(
    (value: string) => {
      const str = value.trim();
      if (!isEmptyStringRegex(str)) {
        setType('password');
      } else {
        setType('text');
      }
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('manage.oldPassword'),
          boo: true
        };
        setOldPasswordHelper(helperData);
        return false;
      } else if (value !== current?.password) {
        const helperData: HelperType = {
          text: t('manage.oldError'),
          boo: true
        };
        setOldPasswordHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setOldPasswordHelper(helperData);
        return true;
      }
    },
    [current?.password, t]
  );
  const handleOldPassword = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    handleVerifyOldPassword(value);
    setOldPassword(value);
  };
  const handleVerifyNewPassword = useCallback(
    (value: string) => {
      const str = value.trim();
      if (!isEmptyStringRegex(str)) {
        setType('password');
      } else {
        setType('text');
      }
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('manage.inputPassword'),
          boo: true
        };
        setNewPasswordHelper(helperData);
        return false;
      } else if (str.length > 50) {
        const helperData: HelperType = {
          text: t('login.maxpw'),
          boo: true
        };
        setNewPasswordHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setNewPasswordHelper(helperData);
        return true;
      }
    },
    [t]
  );
  const handleNewPassword = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    handleVerifyNewPassword(value);
    setNewPassword(value);
  };
  const handleVerifyAgainPassword = useCallback(
    (value: string) => {
      const str = value.trim();
      if (!isEmptyStringRegex(str)) {
        setType('password');
      } else {
        setType('text');
      }
      if (str.length <= 0) {
        const helperData: HelperType = {
          text: t('manage.againPassword'),
          boo: true
        };
        setAgainPasswordHelper(helperData);
        return false;
      } else if (value !== newPassword) {
        const helperData: HelperType = {
          text: t('manage.againNot'),
          boo: true
        };
        setAgainPasswordHelper(helperData);
        return false;
      } else {
        const helperData: HelperType = {
          text: '',
          boo: false
        };
        setAgainPasswordHelper(helperData);
        return true;
      }
    },
    [newPassword, t]
  );
  const handleAgainPassword = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    handleVerifyAgainPassword(value);
    setAgainPassword(value);
  };
  const handleCancel = () => {
    setOldPassword('');
    setNewPassword('');
    setAgainPassword('');
    setAgainPasswordHelper(null);
    setNewPasswordHelper(null);
    setOldPasswordHelper(null);
  };
  useImperativeHandle(ref, () => ({
    handleCancel
  }));
  const handleConfirm = () => {
    const checkOldPassword = handleVerifyOldPassword(oldPassword);
    const checkNewPassword = handleVerifyNewPassword(newPassword);
    const checkAgainPassword = handleVerifyAgainPassword(againPassword);
    if (checkOldPassword && checkNewPassword && checkAgainPassword) {
      setCurrent(() => {
        current!.password = againPassword;
        return current;
      });
      accountList!.map((item: AccountItem) => {
        if (item.privateKey === current?.privateKey) {
          item.password = againPassword;
          return item;
        }
        return item;
      });
      setAccountList(() => {
        return [...accountList!];
      });
      util.setCache('accountList', accountList);
      util.setCache('current', current);
      success();
    }
  };
  useEffect(() => {
    const handleCurrentData = () => {
      const currentData = util.getCache('current');
      const accountData = util.getCache('accountList');
      console.log('🚀 ~ file: ChangePassword.tsx:43 ~ fetchData ~ currentData:', currentData);
      try {
        setCurrent(currentData);
        setAccountList(accountData);
      } catch (error) {
        console.error('Error parsing data:', error);
      }
    };
    handleCurrentData();
  }, []);
  return (
    <Box mb={0}>
      <Typography variant="h6" mb={1}>
        {t('manage.safety')}
      </Typography>
      <Typography variant="body2" mb={2}>
        {t('manage.setting')}
      </Typography>
      <Box sx={{ width: { md: '30%', sm: '100%' } }}>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel
            htmlFor="outlined-adornment-oldPassword"
            required
            sx={{ fontSize: 16 }}
            error={oldPasswordHelper ? oldPasswordHelper.boo : false}>
            {t('manage.check')}
          </InputLabel>
          <OutlinedInput
            fullWidth
            placeholder={t('manage.old')}
            size="small"
            autoComplete="off"
            type={type}
            value={oldPassword}
            id="outlined-adornment-oldPassword"
            onChange={handleOldPassword}
            startAdornment={<InputAdornment position="start"></InputAdornment>}
            label={t('manage.check')}
            error={oldPasswordHelper ? oldPasswordHelper.boo : false}
          />
          <FormHelperText error={true}>{oldPasswordHelper ? oldPasswordHelper.text : ''}</FormHelperText>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel
            htmlFor="outlined-adornment-newPassword"
            required
            sx={{ fontSize: 16 }}
            error={newPasswordHelper ? newPasswordHelper.boo : false}>
            {t('manage.newPassword')}
          </InputLabel>
          <OutlinedInput
            fullWidth
            placeholder={t('manage.new')}
            size="small"
            autoComplete="off"
            type={type}
            value={newPassword}
            id="outlined-adornment-newPassword"
            onChange={handleNewPassword}
            startAdornment={<InputAdornment position="start"></InputAdornment>}
            label={t('manage.newPassword')}
            error={newPasswordHelper ? newPasswordHelper.boo : false}
          />
          <FormHelperText error={true}>{newPasswordHelper ? newPasswordHelper.text : ''}</FormHelperText>
        </FormControl>
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel
            htmlFor="outlined-adornment-againPassword"
            required
            sx={{ fontSize: 16 }}
            error={againPasswordHelper ? againPasswordHelper.boo : false}>
            {t('manage.again')}
          </InputLabel>
          <OutlinedInput
            fullWidth
            placeholder={t('manage.new')}
            size="small"
            autoComplete="off"
            type={type}
            value={againPassword}
            id="outlined-adornment-againPassword"
            onChange={handleAgainPassword}
            startAdornment={<InputAdornment position="start"></InputAdornment>}
            label={t('manage.again')}
            error={againPasswordHelper ? againPasswordHelper.boo : false}
          />
          <FormHelperText error={true}>{againPasswordHelper ? againPasswordHelper.text : ''}</FormHelperText>
        </FormControl>
        <Stack direction="row" justifyContent="space-around">
          <Button variant="outlined" onClick={handleCancel} sx={{ width: '30%' }}>
            {t('login.cancel')}
          </Button>
          <Button variant="filled" onClick={handleConfirm} sx={{ width: '30%' }}>
            {t('login.confirm')}
          </Button>
        </Stack>
      </Box>
    </Box>
  );
};

export default forwardRef(ChangePassword);
