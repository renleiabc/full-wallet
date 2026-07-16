import { LoginType } from '@/dataType';
import { arrLang } from '@/lang/config';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { langValue, localeData, valueData } from '@/store/lang';
import KeyboardBackspaceIcon from '@mui/icons-material/KeyboardBackspace';
import type { SxProps } from '@mui/material';
import { Box, Grid, IconButton, MenuItem, Paper, Select, Stack, Tooltip, Typography } from '@mui/material';
import type { SelectChangeEvent } from '@mui/material/Select';
import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import CreateAccount from './conponents/CreateAccount';
import CreateSetting from './conponents/CreateSetting';
import ImportWallet from './conponents/ImportWallet';
import LoginAccount from './conponents/LoginAccount';
import { LoginContext } from './conponents/LoginContext';

const Login = () => {
  const dispatch = useAppDispatch();
  const locale = useAppSelector(langValue);
  const { t, i18n } = useTranslation();
  const [step, setStep] = useState(1);
  const [isImport, setIsImport] = useState(false);
  const [loginData, setLoginData] = useState<LoginType>({ name: '', password: '' });
  const paperStyle: SxProps = {
    p: 0,
    height: '100vh'
  };
  const handleChangeStep = (num: number, boo = false) => {
    setStep(num);
    setIsImport(boo);
  };
  const handleChangeLoginData = (data: LoginType) => {
    setLoginData(data);
  };
  const handleBack = () => {
    if (step === 3 && isImport) {
      setStep(1);
    } else {
      setStep(() => step - 1);
    }
  };
  const loginSign = useMemo(() => {
    if (step === 1) {
      return t('login.sign');
    } else if (step === 2) {
      return t('login.create');
    } else if (step === 3) {
      return t('login.load');
    } else if (step === 4) {
      return t('login.import');
    }
  }, [step, t]);

  const handleLangChange = (event: SelectChangeEvent) => {
    const value = event.target.value;
    dispatch(valueData(value));
    dispatch(localeData(value));
    localStorage.setItem('lang', value);
    i18n.changeLanguage(value);
  };

  return (
    <Paper sx={paperStyle}>
      <Box height="100%" bgcolor="#f8fcf7" display="flex" justifyContent="center" alignItems="center">
        {/*    <Box flex={2} p={5} display={{ xs: 'none', md: 'block' }}>
          <Typography variant="h3">{t('assets.multi')}</Typography>
        </Box> */}
        <Box width={{ xs: '100%', md: '70%', lg: '65%', xl: '55%' }}>
          <Box p={{ xs: 3, md: 4, lg: 5 }} bgcolor="#fff" borderRadius={10} minHeight={{ xs: '100%', md: '384px' }}>
            <Grid container spacing={1} alignItems="center" justifyContent="space-between" mb={2}>
              <Grid item>
                <img src="/avatar-2.png" alt="logo" width="50" />
              </Grid>
              <Grid>
                {step > 1 ? (
                  <IconButton color="inherit" sx={{ p: 0.5 }} onClick={handleBack}>
                    <Tooltip title={t('login.back')}>
                      <KeyboardBackspaceIcon />
                    </Tooltip>
                  </IconButton>
                ) : (
                  ''
                )}
              </Grid>
            </Grid>
            <Stack width="100%" direction="row" justifyContent="space-between" flexWrap="wrap">
              <Box width={{ sm: '100%', md: '50%' }}>
                <Typography variant="h3" mb={2} sx={{ fontSize: { xs: '20px', md: '24px', lg: '28px', xl: '30px' } }}>
                  {loginSign}
                </Typography>
                {step === 1 ? (
                  <Typography variant="body2" mb={2}>
                    {t('login.continue')}
                  </Typography>
                ) : (
                  ''
                )}
              </Box>
              <Box width={{ sm: '100%', md: '50%' }}>
                {step === 1 ? (
                  <LoginAccount change={handleChangeStep}></LoginAccount>
                ) : step === 2 ? (
                  <CreateAccount change={handleChangeStep} changeLogin={handleChangeLoginData}></CreateAccount>
                ) : step === 3 ? (
                  <CreateSetting change={handleChangeStep} changeLogin={handleChangeLoginData}></CreateSetting>
                ) : step === 4 ? (
                  <Box display="flex" alignItems="center" height="100%">
                    <LoginContext.Provider value={{ change: handleChangeStep, loginData }}>
                      <ImportWallet></ImportWallet>
                    </LoginContext.Provider>
                  </Box>
                ) : (
                  ''
                )}
              </Box>
            </Stack>
          </Box>
          <Box>
            <Select
              sx={{
                '& fieldset': {
                  border: 'none'
                }
              }}
              labelId="lang-simple-select-label"
              id="lang-simple-select"
              value={locale}
              onChange={handleLangChange}>
              {arrLang.map((item: { label: string; value: string }) => {
                return (
                  <MenuItem key={item.value} value={item.value}>
                    {item.label}
                  </MenuItem>
                );
              })}
            </Select>
          </Box>
        </Box>
      </Box>
    </Paper>
  );
};

export default Login;
