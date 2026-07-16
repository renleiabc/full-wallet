import { Box, Button, Dialog, DialogActions, DialogContent, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';

const DexRouter = ({ isRouter }: { isRouter: boolean }) => {
  const { t } = useTranslation();
  const handleRouterClose = () => {};
  return (
    <Dialog fullWidth={true} aria-labelledby="customized-dialog-nesting" open={isRouter}>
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
        <Box border={1} borderColor={(theme) => theme.palette.outlineVariant.main} borderRadius={2} p={2} mb={3}></Box>
        <Typography variant="body2" mb={0.5}>
          {t('swap.upperLimit')}
        </Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center' }}>
        <Button onClick={handleRouterClose} variant="filled" sx={{ width: '50%' }} size="large">
          {t('swap.understand')}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DexRouter;
