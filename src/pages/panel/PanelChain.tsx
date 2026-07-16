import { AssetsItem, AssetsList, NftItem, NftParams, TotalData } from '@/dataType';
import { handleAssetDistribution, handleAssets, handleAssetTotal, handleNftList } from '@/plugins/request/api';
import util from '@/plugins/util';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import { Box, Button, IconButton, List, ListItem, Paper, Stack, styled, Typography } from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import errorImage from '/public/error.png';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.surfaceContainer.main,
  borderRadius: 10,
  width: '30%',
  color: theme.palette.text.secondary,
  padding: 20
}));

export const Component = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { name, chainId } = useParams();
  const current = util.getCache('current');
  const [assetsList, setAssetsList] = useState<AssetsList>([]);
  const [assetsTotal, setAssetsTotal] = useState<TotalData | null>(null);
  const [isHide, setIsHide] = useState(false);
  const [nftList, setNftList] = useState<NftItem[] | null>(null);
  const nftParams = useMemo(() => {
    const obj: NftParams = {
      walletId: current.walletId, //'00c3b334-e17c-5662-adbd-08be883c483e',
      limit: 12,
      page: 1,
      search: ''
    };
    if (chainId) {
      obj.chainIds = [Number(chainId)];
    }
    return obj;
  }, [chainId, current.walletId]);
  const allParams = useMemo(() => {
    return {
      assetsParams: {
        walletId: current.walletId,
        chainIds: [Number(chainId)],
        tokenIds: [],
        hideZeroValue: false,
        hideSmallValue: false
      },
      totalParams: {
        walletId: current.walletId as string,
        chainIds: [Number(chainId!)],
        hideSmallValue: false
      }
    };
  }, [chainId, current.walletId]);
  const handleGetAssetCommonAll = useCallback(async () => {
    const res = await handleAssets(allParams.assetsParams);
    const total = await handleAssetTotal(allParams.totalParams);
    console.log('🚀 ~ file: PanelChain.tsx:29 ~ handleGetAssetCommonAll ~ total:', total);
    console.log('🚀 ~ file: AssetsContent.tsx:60 ~ handleGetAssetCommonAll ~ res:', res);
    const nft = await handleNftList(nftParams);
    if (nft && nft.list) {
      const nftSlice = [...nft.list.slice(0, 2)];
      setNftList(nftSlice);
    }
    if (total) {
      setAssetsTotal(total);
    }
    if (res) {
      const arr = [...res.slice(0, 4)];
      console.log('🚀 ~ file: PanelContent.tsx:46 ~ handleGetAssetCommonAll ~ arr:', arr);
      setAssetsList(arr);
    } else {
      setAssetsList([]);
    }
  }, [allParams.assetsParams, allParams.totalParams, nftParams]);
  const handleGetAssetDistribution = useCallback(async () => {
    const res = await handleAssetDistribution({ walletId: current.walletId });
    console.log('🚀 ~ file: PanelChain.tsx:86 ~ handleGetAssetDistribution ~ res:', res);
  }, [current.walletId]);
  useEffect(() => {
    handleGetAssetCommonAll();
  }, [handleGetAssetCommonAll]);

  useEffect(() => {
    handleGetAssetDistribution();
  }, [handleGetAssetDistribution]);
  const handleAllNetwork = () => {
    navigate(`/assets/content/${name!}/${chainId}`);
  };
  return (
    <Box>
      <Stack direction="row" mb={1}>
        <Typography variant="h5" mr={2}>
          {t('nav.assets')}
        </Typography>
        <IconButton
          aria-label="ContentCopyIcon"
          onClick={() => {
            setIsHide(!isHide);
          }}
          size="small">
          {isHide ? <VisibilityOffIcon /> : <RemoveRedEyeIcon />}
        </IconButton>
      </Stack>
      <Typography variant="body1" component="span" mr={2} fontWeight="bold">
        {isHide ? '********' : `$ ${assetsTotal ? util.format(assetsTotal.total) : 0}`}
      </Typography>
      <Stack direction="row" justifyContent="space-between" my={5}>
        <Item>
          <Typography fontWeight="bold" textAlign="center" mb={2}>
            {t('assets.hold')}
          </Typography>
          {assetsList.length ? (
            <Box>
              {assetsList.map((item: AssetsItem, index: number) => {
                return (
                  <Box key={index} display="flex" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography>{item.symbol}</Typography>
                    <Box>
                      <Typography textAlign="right">$ {util.format(item.currencyAmount)}</Typography>
                      <Typography textAlign="right">{item.amount}</Typography>
                    </Box>
                  </Box>
                );
              })}
              <Box textAlign="center">
                <Button onClick={handleAllNetwork} variant="text">
                  {t('assets.other')}
                </Button>
              </Box>
            </Box>
          ) : (
            <Typography variant="body1" textAlign="center">
              {t('login.no')}
            </Typography>
          )}
        </Item>
        <Item>
          <Typography fontWeight="bold" textAlign="center" mb={2}>
            {t('assets.nft')}
          </Typography>

          {nftList && nftList.length > 0 ? (
            <Box>
              <List
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  mb: { xs: 2, md: 3, lg: 5 }
                }}>
                {nftList.map((item: NftItem) => {
                  return (
                    <ListItem
                      key={item.id}
                      sx={{
                        width: { sm: '100%', md: '48%' },
                        px: 3,
                        py: 2,
                        backgroundColor: (theme) => theme.palette.surfaceContainer.main,
                        borderRadius: 5,
                        mb: 2,
                        justifyContent: 'space-between',
                        '&:not(:nth-child(4n))': {
                          marginRight: 'calc(4% / 3)'
                        }
                      }}>
                      <Box width="100%">
                        <Box display="flex" justifyContent="center" alignItems="center" width="100%" mb={1}>
                          {item.imageUrl ? (
                            <img
                              srcSet={item.imageUrl}
                              src={item.imageUrl}
                              alt={`NFT ${item.id}`}
                              loading="lazy"
                              className="rounded-2xl"
                              style={{ width: '100%', maxHeight: '200px' }}
                            />
                          ) : (
                            <img
                              srcSet={errorImage}
                              src={errorImage}
                              alt={`NFT ${item.id}`}
                              loading="lazy"
                              className="rounded-2xl"
                              style={{ width: '100%', maxHeight: '200px' }}
                            />
                          )}
                        </Box>
                        <Box>
                          <Stack direction="row" alignItems="center" justifyContent={'center'}>
                            <Typography variant="body1" mb={1}>
                              {item.name}
                            </Typography>
                          </Stack>
                          <Typography variant="body1" textAlign="center">
                            {item.collection}
                          </Typography>
                        </Box>
                      </Box>
                    </ListItem>
                  );
                })}
              </List>
              <Box textAlign="center">
                <Button onClick={handleAllNetwork} variant="text">
                  {t('assets.other')}
                </Button>
              </Box>
            </Box>
          ) : (
            <Typography variant="body1" textAlign="center">
              {t('login.no')}
            </Typography>
          )}
        </Item>
        <Item>
          <Typography fontWeight="bold" textAlign="center" mb={2}>
            {t('assets.defi')}
          </Typography>
        </Item>
      </Stack>
    </Box>
  );
};
