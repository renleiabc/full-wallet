import { TokenBalanceDetail } from '@/dataType';
import ImageIcon from '@mui/icons-material/Image';
import { Avatar, Box, Stack, Typography } from '@mui/material';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import MutiContext from '../componments/MutiContext';
import SwapCode from '../componments/SwapCode';
import TokenHistory from '../componments/TokenHistory';
export const Component = () => {
  const { mutiDetails, tokenId, multiId } = useContext(MutiContext);
  const { t } = useTranslation();
  const tokenInfo = useMemo(() => {
    if (mutiDetails) {
      const obj = mutiDetails.tokenBalanceDetail.find((item: TokenBalanceDetail) => item.tokenId === tokenId);
      return obj;
    }
    return null;
  }, [mutiDetails, tokenId]);
  console.log('🚀 ~ file: AssetsDetailsOthers.tsx:23 ~ tokenInfo ~ tokenInfo:', tokenInfo);
  return (
    <Box>
      {tokenInfo ? (
        <Box>
          <Stack direction="row" justifyContent="space-between">
            <Box width="48%">
              <Typography mb={3} fontWeight="bold">
                {t('assets.details')}
              </Typography>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center">
                  {tokenInfo.logoUrl ? (
                    <Avatar src={tokenInfo.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                  ) : (
                    <Avatar sx={{ width: 50, height: 50 }}>
                      <ImageIcon fontSize="small" />
                    </Avatar>
                  )}
                  <Typography ml={3}>{tokenInfo.symbol}</Typography>
                </Stack>
                <Box textAlign="right">
                  <Typography>$ {tokenInfo.currencyAmount}</Typography>
                  <Typography>{tokenInfo.amount}</Typography>
                </Box>
              </Stack>
            </Box>
            <Box width="48%">
              <SwapCode tokenInfo={tokenInfo} multiId={multiId}></SwapCode>
            </Box>
          </Stack>
        </Box>
      ) : (
        ''
      )}
      <TokenHistory tokenId={tokenId}></TokenHistory>
    </Box>
  );
};
