import { Box } from '@mui/material';
import { useTranslation } from 'react-i18next';

export const Component = () => {
  const { t } = useTranslation();
  return <Box>{t('assets.swap')}</Box>;
};

Component.displayName = 'SwapPage';
