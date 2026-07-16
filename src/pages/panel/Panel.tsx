import { ApprovalTotal, AssetDistributed, AssetDistributedList } from '@/dataType';
import { handleAssetDistribution, handleSecurityApprovalTotal } from '@/plugins/request/api';
import util from '@/plugins/util';
import {
  Box,
  Divider,
  ImageList,
  ImageListItem,
  LinearProgress,
  linearProgressClasses,
  styled,
  Typography
} from '@mui/material';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import AllChain from './components/AllChain';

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
const Panel = () => {
  const { t } = useTranslation();
  const current = util.getCache('current');
  const [assetDistribution, setAssetDistribution] = useState<AssetDistributedList | null>(null);
  const [approvalTotal, setApprovalTotal] = useState<ApprovalTotal | null>(null);
  const walletId = useMemo(() => {
    return current.walletId as string;
  }, [current.walletId]);
  const handleGetAsset = useCallback(async () => {
    const distribution = await handleAssetDistribution({ walletId });
    const total = await handleSecurityApprovalTotal({ walletId });
    setApprovalTotal(total);
    setAssetDistribution(distribution);
  }, [walletId]);

  useEffect(() => {
    handleGetAsset();
  }, [handleGetAsset]);
  return (
    <React.Fragment>
      <Box display="flex">
        <AllChain></AllChain>
        <Divider orientation="vertical" variant="middle" flexItem />
        <Box ml={5} flex={1}>
          <Outlet />
          <Typography fontWeight="bold" mb={2}>
            {t('assets.distribution')}
          </Typography>
          {assetDistribution ? (
            <Box display="flex" justifyContent="space-between" mb={5}>
              <Box
                color="white"
                sx={{
                  display: 'flex',
                  textAlign: 'center',
                  bgcolor: 'primary.main',
                  width: 100,
                  height: 100,
                  borderRadius: '50%',
                  flexWrap: 'wrap',
                  alignContent: 'center'
                }}>
                <Typography fontWeight="bold" mb={2} width="100%">
                  {assetDistribution.length}
                </Typography>
                <Typography mb={2} width="100%">
                  {t('assets.net')}
                </Typography>
              </Box>
              <Box width="60%" maxHeight="300px" sx={{ overflowY: 'auto' }}>
                {assetDistribution.map((item: AssetDistributed, index: number) => {
                  return (
                    <Box key={index} mb={1}>
                      <Box display="flex" alignItems="center" position="relative" justifyContent="space-between">
                        <Typography width={100}>{item.chainName}</Typography>
                        <Box width="50%">
                          <BorderLinearProgress
                            variant="determinate"
                            value={Number(100 * Number(item.proportion))}></BorderLinearProgress>
                        </Box>
                        <Box textAlign="right" ml={5} width="20%">
                          <Typography>$ {item.currencyAmount}</Typography>
                          <Typography>{item.currencyAmount}</Typography>
                        </Box>
                        <Typography position="absolute" sx={{ m: 'auto', right: 0, left: 0 }} textAlign="center">
                          {Number(100 * Number(item.proportion))} %
                        </Typography>
                      </Box>
                    </Box>
                  );
                })}
              </Box>
            </Box>
          ) : (
            ''
          )}
          <Typography fontWeight="bold" mb={2}>
            {t('assets.dapp')}
          </Typography>
          <ImageList
            sx={{ width: '100%', display: 'flex', justifyContent: 'space-between', textAlign: 'center' }}
            cols={4}>
            {[1, 2, 3, 4].map((item: number) => {
              return (
                <ImageListItem key={item} sx={{ width: '15%' }}>
                  <img
                    srcSet={`https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                    src={`https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?w=164&h=164&fit=crop&auto=format`}
                    alt={`Hats${item}`}
                    loading="lazy"
                    className="rounded-2xl"
                  />
                  <Typography my={2} fontWeight="bold">
                    DApp Name
                  </Typography>
                </ImageListItem>
              );
            })}
          </ImageList>
          <Typography fontWeight="bold" mb={5}>
            {t('assets.safety')}
          </Typography>
          {approvalTotal ? (
            <Box display="flex" justifyContent="space-around" mb={5}>
              <Box
                color="white"
                sx={{
                  display: 'flex',
                  textAlign: 'center',
                  bgcolor: 'primary.main',
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  flexWrap: 'wrap',
                  alignContent: 'center'
                }}>
                <Typography fontWeight="bold" mb={2} width="100%">
                  {approvalTotal.chain}
                </Typography>
                <Typography mb={2} width="100%">
                  {t('assets.connact')}
                </Typography>
              </Box>
              <Box
                color="white"
                sx={{
                  display: 'flex',
                  textAlign: 'center',
                  bgcolor: 'primary.main',
                  width: 200,
                  height: 200,
                  borderRadius: '50%',
                  flexWrap: 'wrap',
                  alignContent: 'center'
                }}>
                <Typography fontWeight="bold" mb={2} width="100%">
                  10
                </Typography>
                <Typography mb={2} width="100%">
                  {t('assets.empower')}
                </Typography>
              </Box>
            </Box>
          ) : (
            ''
          )}
        </Box>
      </Box>
    </React.Fragment>
  );
};

export default Panel;
