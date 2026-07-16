import { useTranslation } from 'react-i18next';
import { Box, Stack, Typography } from '@mui/material';

export const Component = () => {
  const { t } = useTranslation();
  return (
    <Box>
      <Stack>
        <Typography>{t('nav.community')}</Typography>
      </Stack>
    </Box>
  );
};

Component.displayName = 'CommunityPage';
