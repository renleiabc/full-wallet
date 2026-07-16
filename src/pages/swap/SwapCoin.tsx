import SwapBox from '@/components/swap/SwapBox';
import { Box, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import TradingCharts from './componments/TradingCharts';
export const Component = () => {
  const { t } = useTranslation();

  return (
    <Box>
      <Typography variant="h5" mb={5}>
        {t('assets.swap')}
      </Typography>
      <Stack>
        <Stack direction="row" spacing={5}>
          <Box flex={1}>
            <SwapBox></SwapBox>
          </Box>
          <Box flex={2}>
            <TradingCharts></TradingCharts>
          </Box>
        </Stack>
      </Stack>
      {/* slippage setting */}
    </Box>
  );
};

Component.displayName = 'EarnPage';
