import { TokenBalanceDetail } from '@/dataType';
import util from '@/plugins/util';
import ImageIcon from '@mui/icons-material/Image';
import { Avatar, Badge, Box, Button, Stack, Typography } from '@mui/material';
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { styled } from '@mui/material/styles';
import { useContext, useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import MutiContext from '../componments/MutiContext';
import TokenHistory from '../componments/TokenHistory';

const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
  height: 30,
  borderRadius: 10,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[theme.palette.mode === 'light' ? 200 : 800]
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 10,
    backgroundColor: theme.palette.success.main
  }
}));
export const Component = () => {
  const { t } = useTranslation();
  const { mutiDetails, multiId } = useContext(MutiContext);
  console.log('🚀 ~ file: AssetsDetailsAll.tsx:26 ~ Component ~ mutiDetails:', mutiDetails);
  const amount = useMemo(() => {
    const arr =
      mutiDetails &&
      mutiDetails.tokenBalanceDetail.filter((item: TokenBalanceDetail) => {
        console.log('🚀 ~ file: AssetsDetailsAll.tsx:15 ~ mutiDetails.tokenBalanceDetail.filter ~ item:', item);
        return util.greaterThanZero('0', 0);
      });
    if (arr) {
      return arr.length;
    } else {
      return 0;
    }
  }, [mutiDetails]);
  return (
    <Box>
      {mutiDetails ? (
        <>
          <Stack direction="row" justifyContent="space-between">
            <Box width="48%">
              <Typography mb={3} fontWeight="bold">
                {t('assets.overview')}
              </Typography>
              <Stack direction="row" alignItems="center" justifyContent="space-between">
                <Stack direction="row" alignItems="center">
                  {mutiDetails.logoUrl ? (
                    <Avatar src={mutiDetails.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                  ) : (
                    <Avatar sx={{ width: 50, height: 50 }}>
                      <ImageIcon fontSize="small" />
                    </Avatar>
                  )}
                  <Typography ml={5}>{mutiDetails.symbol}</Typography>
                </Stack>
                <Box textAlign="right">
                  <Typography>$ {mutiDetails.currencyAmount}</Typography>
                  <Typography>{mutiDetails.tokenAmount}</Typography>
                </Box>
              </Stack>
            </Box>
            <Box width="48%">
              <Typography mb={3} fontWeight="bold">
                {t('assets.distribution')}
              </Typography>
              <Stack direction="row" justifyContent="space-between">
                <Badge
                  color="success"
                  overlap="circular"
                  badgeContent={String(amount)}
                  anchorOrigin={{ vertical: 'top', horizontal: 'left' }}
                  sx={{
                    '& .MuiBadge-badge': {
                      top: 15,
                      width: 50,
                      height: 50,
                      borderRadius: '50%'
                    }
                  }}>
                  <Box
                    component="span"
                    color="white"
                    sx={{
                      textAlign: 'center',
                      bgcolor: 'primary.main',
                      width: 80,
                      height: 80,
                      lineHeight: '80px',
                      borderRadius: '50%'
                    }}>
                    {mutiDetails.tokenBalanceDetail.length}
                  </Box>
                </Badge>
                <Box width="80%" maxHeight="300px" sx={{ overflowY: 'auto' }}>
                  {mutiDetails.tokenBalanceDetail.map((item: TokenBalanceDetail) => {
                    return (
                      <Box key={item.tokenId} mb={1}>
                        <Box display="flex" alignItems="end" justifyContent="space-between">
                          <Typography>{item.chainName}</Typography>
                          <Box textAlign="right">
                            <Typography>$ {item.currencyAmount}</Typography>
                            <Typography>{item.amount}</Typography>
                          </Box>
                        </Box>
                        <Box display="flex" alignItems="center" position="relative">
                          <Box flex={1}>
                            <BorderLinearProgress
                              variant="determinate"
                              value={Number(item.proportion) * 100}></BorderLinearProgress>
                          </Box>
                          <Typography position="absolute" sx={{ m: 'auto', right: 0, left: 0, textAlign: 'center' }}>
                            {Number(item.proportion) * 100} %
                          </Typography>
                        </Box>
                      </Box>
                    );
                  })}
                </Box>
              </Stack>
            </Box>
          </Stack>
          <Typography mb={3}>{t('assets.select')}</Typography>
          <Stack direction="row">
            <Button variant="filled" disabled>
              {t('assets.transfer')}
            </Button>
            <Button variant="filled" sx={{ ml: 3 }} disabled>
              {t('assets.receive')}
            </Button>
            <Button variant="filled" sx={{ ml: 3 }} disabled>
              {t('assets.swap')}
            </Button>
          </Stack>
          <TokenHistory multiId={multiId}></TokenHistory>
        </>
      ) : (
        ''
      )}
    </Box>
  );
};

Component.displayName = 'AssetsDetailsAllPage';
