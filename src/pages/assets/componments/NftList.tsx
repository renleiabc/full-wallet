import SkeletonBox from '@/components/loading/SkeletonBox';
import { NftItem, NftList, NftParams } from '@/dataType';
import { handleNftList } from '@/plugins/request/api';
import util from '@/plugins/util';
import { Box, Button, List, ListItem, Pagination, Stack, Typography } from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import errorImage from '/public/error.png';

const NftListComponent = ({
  searchNft,
  tabValue,
  chainId
}: {
  searchNft: string;
  tabValue: number;
  chainId?: number;
}) => {
  const { t } = useTranslation();
  const current = util.getCache('current');
  const [pageNft, setPageNft] = useState(1);
  const [nftList, setNftList] = useState<NftList | null>(null);
  const nftParams = useMemo(() => {
    console.log(pageNft);
    const obj: NftParams = {
      walletId: current.walletId, // '00c3b334-e17c-5662-adbd-08be883c483e',
      limit: 12,
      page: pageNft,
      search: searchNft
    };
    if (chainId) {
      obj.chainIds = [chainId];
    }
    return obj;
  }, [chainId, current.walletId, pageNft, searchNft]);
  const handleGetNftList = useCallback(async () => {
    console.log(nftParams);
    const res = await handleNftList(nftParams);
    console.log('🚀 ~ file: AssetsContent.tsx:60 ~ handleGetAssetCommonAll ~ res:', res);
    if (res) {
      setNftList(res);
    }
  }, [nftParams]);
  useEffect(() => {
    if (tabValue === 1) {
      handleGetNftList();
    }
  }, [handleGetNftList, tabValue]);
  const handleChangePage = (_event: React.ChangeEvent<unknown>, page: number) => {
    console.log('🚀 ~ file: AssetsAll.tsx:183 ~ handleChangePage ~ page:', page);
    setPageNft(() => {
      return page;
    });
  };
  return (
    <Box>
      {nftList ? (
        <>
          {nftList.list.length ? (
            <Box minHeight="50vh" maxHeight="60vh" sx={{ overflowY: 'auto', mb: 2 }}>
              <List
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  mb: { xs: 2, md: 3, lg: 5 }
                }}>
                {nftList.list.map((item: NftItem) => {
                  return (
                    <ListItem
                      key={item.id}
                      sx={{
                        width: { sm: '100%', md: '24%' },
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
                        <Box display="flex" justifyContent="center" alignItems="center" width="100%" mb={2}>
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
                          <Stack direction="row" alignItems="center">
                            <Typography variant="body1" mb={1}>
                              {item.name}
                            </Typography>
                            <Button
                              disabled={!item.marketUrl}
                              target="_blank"
                              component={Link}
                              to={item.marketUrl}
                              sx={{
                                textTransform: 'capitalize',
                                ml: 'auto'
                              }}>
                              {t('assets.link')}
                            </Button>
                          </Stack>
                          <Typography variant="body1">{item.collection}</Typography>
                        </Box>
                      </Box>
                    </ListItem>
                  );
                })}
              </List>
            </Box>
          ) : (
            <Typography variant="body1">{t('login.no')}</Typography>
          )}
        </>
      ) : (
        <SkeletonBox num={5}></SkeletonBox>
      )}
      {nftList && Math.ceil(nftList.total / nftParams.limit) > 1 ? (
        <Stack spacing={2} direction="row" justifyContent="center">
          <Pagination
            shape="rounded"
            onChange={handleChangePage}
            page={pageNft}
            count={Math.ceil(nftList.total / nftParams.limit)}
          />
        </Stack>
      ) : (
        ''
      )}
    </Box>
  );
};

export default NftListComponent;
