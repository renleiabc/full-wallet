import { useState, useCallback, ChangeEvent } from 'react';
import { FormControl, TextField, Box, Modal, DialogActions, Button, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import util from '@/plugins/util';

const PasswordBox = ({ isCheck, close, confirm }: { isCheck: boolean; close: () => void; confirm: () => void }) => {
  const { t } = useTranslation();
  const currentWellet = util.getCache('currentWellet');
  const [type, setType] = useState('text');
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState(false);
  const [passwordErrorText, setPasswordErrorText] = useState(t('login.pwEmpty'));
  const handleClose = () => {
    setPassword('');
    setType('');
    close();
  };
  const handleCheckPassword = useCallback(
    (value: string) => {
      if (value == '') {
        setPasswordError(true);
        setPasswordErrorText(t('login.pwEmpty'));
        return false;
      } else if (value !== currentWellet!.password) {
        setPasswordError(true);
        setPasswordErrorText(t('login.incorrect'));
        return false;
      } else {
        setPasswordError(false);
        setPasswordErrorText('');
        return true;
      }
    },
    [currentWellet, t]
  );
  const handleChangePassword = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setType('password');
    setPassword(event.target.value);
    handleCheckPassword(value);
  };
  const handleConfirm = () => {
    const boo = handleCheckPassword(password);
    if (boo) {
      setPassword('');
      setType('text');
      confirm();
    }
  };
  return (
    <>
      <Modal
        open={isCheck}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description">
        <Box
          sx={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            bgcolor: 'background.paper',
            boxShadow: 24,
            p: 2,
            borderRadius: 2,
            width: { xs: '90%', md: '50%', lg: '30%', xl: '20%' }
          }}>
          <Typography id="modal-modal-title" variant="h6" component="h2" mb={3}>
            {t('assets.check')}
          </Typography>
          <FormControl sx={{ minWidth: 120, width: '100%', mb: 3 }} required>
            <TextField
              required
              label={t('login.password')}
              onChange={handleChangePassword}
              size="small"
              autoComplete="off"
              inputMode="none"
              variant="outlined"
              color="secondary"
              type={type}
              value={password}
              error={passwordError}
              fullWidth
              helperText={passwordError ? passwordErrorText : ''}
            />
          </FormControl>
          <DialogActions>
            <Button onClick={handleClose}>{t('login.cancel')}</Button>
            <Button onClick={handleConfirm}>{t('login.confirm')}</Button>
          </DialogActions>
        </Box>
      </Modal>
    </>
  );
};
export default PasswordBox;
