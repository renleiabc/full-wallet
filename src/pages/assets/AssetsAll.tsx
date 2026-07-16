import SkeletonBox from '@/components/loading/SkeletonBox';
import { AssetsCommonAll, AssetsCommonAllList } from '@/dataType';
import { handleAssetCommonAll } from '@/plugins/request/api';
import util from '@/plugins/util';
import ImageIcon from '@mui/icons-material/Image';
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  List,
  ListItem,
  ListItemText,
  Stack,
  Tab,
  Tabs,
  TextField,
  Typography
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { ChangeEvent, Fragment, MouseEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate, useParams } from 'react-router-dom';
import SwipeableViews from 'react-swipeable-views';
import NftListComponent from './componments/NftList';
import TokenManage from './componments/TokenManage';

interface TabPanelProps {
  children?: React.ReactNode;
  dir?: string;
  index: number;
  value: number;
}
function TabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`full-width-tabpanel-${index}`}
      aria-labelledby={`full-width-tab-${index}`}
      {...other}>
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`
  };
}
export const Component = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const { name } = useParams();
  const current = util.getCache('current');
  const [assetsList, setAssetsList] = useState<AssetsCommonAllList | null>(null);
  const [allAssets, setAllAssets] = useState<string | null>('');
  console.log('🚀 ~ file: AssetsContent.tsx:43 ~ Component ~ current:', current);
  const [tabValue, setTabValue] = useState(0);
  const [search, setSearch] = useState('');
  const [isSmall, setIsSmall] = useState(false);
  const [isZero, setIsZero] = useState(false);
  const [searchNft, setSearchNft] = useState('');
  const [all, setAll] = useState<AssetsCommonAllList | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  useEffect(() => {
    setTabValue(0);
  }, [name]);
  const handleChangeIndex = (index: number) => {
    console.log('🚀 ~ file: Assets.tsx:47 ~ handleChangeIndex ~ index:', index);
    setTabValue(index);
  };
  const allParams = useMemo(() => {
    return {
      walletId: current.walletId,
      hideSmallValue: isSmall,
      hideZeroValue: isZero
    };
  }, [current.walletId, isSmall, isZero]);
  const handleGetAssetCommonAll = useCallback(async () => {
    const res = await handleAssetCommonAll(allParams);
    console.log('🚀 ~ file: AssetsContent.tsx:60 ~ handleGetAssetCommonAll ~ res:', res);
    if (res) {
      const all = res.reduce((val: any, item: AssetsCommonAll) => {
        return util.fromPuls(val, Number(item.currencyAmount));
      }, 0);
      setAllAssets(util.format(all));
      setAssetsList(res);
      setAll(res);
    } else {
      setAllAssets('');
      setAll([]);
      setAssetsList([]);
    }
  }, [allParams]);
  useEffect(() => {
    handleGetAssetCommonAll();
  }, [handleGetAssetCommonAll]);
  const handleChainDetails = (item: AssetsCommonAll) => {
    console.log('🚀 ~ file: AssetsContent.tsx:92 ~ handleChainDetails ~ item:', item);
    if (item.multiId) {
      navigate({
        pathname: `/assets/details`,
        search: `?${createSearchParams({
          query: encodeURIComponent(
            JSON.stringify({
              multiId: item.multiId
            })
          )
        })}`
      });
    } else {
      navigate({
        pathname: `/assets/details/${util.clearEmpty(item.tokenBalanceDetail[0].chainName)}/${item.tokenBalanceDetail[0].chainId}/${item.tokenBalanceDetail[0].tokenId}`
      });
    }
  };
  const handleTabsChange = (_event: React.SyntheticEvent, newValue: number) => {
    console.log('🚀 ~ file: Assets.tsx:44 ~ handleChange ~ newValue:', newValue);
    setTabValue(newValue);
    setSearchNft('');
  };
  const handleOpenPopover = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const handleReset = () => {
    handleGetAssetCommonAll();
  };
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    console.log(value);
    setSearch(value);
    if (value) {
      const keywords = value.toLocaleLowerCase();
      const arr = assetsList!.filter((item: AssetsCommonAll) => item.symbol.toLocaleLowerCase().includes(keywords));
      console.log('🚀 ~ file: MenuChain.tsx:79 ~ handleSearch ~ arr:', arr);
      setAssetsList([...arr!]);
    } else {
      setAssetsList([...all!]);
    }
  };
  const handleSmallCheck = (event: ChangeEvent<HTMLInputElement>) => {
    setIsSmall(event.target.checked);
  };
  const handleZeroCheck = (event: ChangeEvent<HTMLInputElement>) => {
    setIsZero(event.target.checked);
  };
  const handleSearchNft = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    console.log(value);
    setSearchNft(value);
  };
  return (
    <Box sx={{ bgcolor: 'background.paper' }}>
      <Box textAlign="center" mb={3}>
        <Typography variant="h5" mb={1}>
          $ {allAssets}
        </Typography>
        <Typography variant="h6">{t('assets.value')}</Typography>
      </Box>
      <Stack direction="row" justifyContent="space-between">
        <AppBar position="static" sx={{ width: 500 }}>
          <Tabs
            value={tabValue}
            onChange={handleTabsChange}
            indicatorColor="secondary"
            textColor="inherit"
            variant="fullWidth"
            aria-label="full width tabs assets"
            sx={{
              '& .MuiTab-root': {
                textTransform: 'capitalize'
              }
            }}>
            <Tab label={t('nav.assets')} {...a11yProps(0)} />
            <Tab label="NFT" {...a11yProps(1)} />
            <Tab label="Defi" {...a11yProps(2)} />
          </Tabs>
        </AppBar>
        <Box>
          {tabValue === 0 ? (
            <>
              <TextField
                value={search}
                id="outlined-basic"
                label={t('assets.search')}
                variant="outlined"
                size="small"
                onChange={handleSearch}
                placeholder={t('assets.search')}
              />
              <Button variant="filled" sx={{ ml: 2 }} onClick={handleOpenPopover}>
                {t('assets.token')}
              </Button>
            </>
          ) : (
            <TextField
              value={searchNft}
              id="outlined-basic"
              label={t('assets.searchNft')}
              variant="outlined"
              size="small"
              onChange={handleSearchNft}
              placeholder={t('assets.searchNft')}
            />
          )}
        </Box>
      </Stack>
      <SwipeableViews
        axis={theme.direction === 'rtl' ? 'x-reverse' : 'x'}
        index={tabValue}
        onChangeIndex={handleChangeIndex}>
        <TabPanel value={tabValue} index={0} dir={theme.direction}>
          <Stack direction="row" justifyContent="end" mb={3}>
            <Box>
              <FormControlLabel
                control={<Checkbox onChange={handleSmallCheck} checked={isSmall} size="medium" />}
                label={t('assets.small')}
                sx={{ '& .MuiTypography-root': { fontSize: 14 } }}></FormControlLabel>
              <FormControlLabel
                control={<Checkbox onChange={handleZeroCheck} checked={isZero} size="medium" />}
                label={t('assets.zero')}
                sx={{ '& .MuiTypography-root': { fontSize: 14 } }}></FormControlLabel>
            </Box>
          </Stack>
          {
            <Box>
              {assetsList ? (
                <>
                  {assetsList.length ? (
                    <Box minHeight="50vh" maxHeight="60vh" sx={{ overflowY: 'auto', mb: 2 }}>
                      <List
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          flexWrap: 'wrap',
                          mb: { xs: 2, md: 3, lg: 5 }
                        }}>
                        {assetsList.map((item: AssetsCommonAll, index: number) => {
                          return (
                            <ListItem
                              key={index}
                              sx={{
                                width: { sm: '100%', md: '48%' },
                                px: 3,
                                py: 2,
                                backgroundColor: (theme) => theme.palette.surfaceContainer.main,
                                borderRadius: 5,
                                mb: 2,
                                cursor: 'pointer',
                                justifyContent: 'space-between'
                              }}
                              onClick={() => {
                                handleChainDetails(item);
                              }}>
                              <Stack flexGrow={0} direction="row" alignItems="center">
                                <Badge
                                  color="primary"
                                  variant="standard"
                                  overlap="rectangular"
                                  anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                                  badgeContent={
                                    item.tokenBalanceDetail && item.tokenBalanceDetail.length > 1 ? (
                                      <Typography fontSize={12}>{t('assets.more')}</Typography>
                                    ) : null
                                  }
                                  sx={{
                                    '& .MuiBadge-badge': {
                                      bottom: '23px'
                                    }
                                  }}>
                                  {item.logoUrl ? (
                                    <Avatar src={item.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                                  ) : (
                                    <Avatar sx={{ width: 50, height: 50 }}>
                                      <ImageIcon fontSize="small" />
                                    </Avatar>
                                  )}
                                </Badge>
                                <ListItemText primary={`${item.symbol}`} sx={{ ml: 1 }} />
                              </Stack>
                              <ListItemText
                                sx={{ flexGrow: 0, textAlign: 'right' }}
                                primary={
                                  <Fragment>
                                    <Typography variant="body1" textAlign="right" component="span">
                                      $ {item.currencyAmount}
                                    </Typography>
                                  </Fragment>
                                }
                                secondary={
                                  <Fragment>
                                    <Typography variant="body1" textAlign="right" component="span">
                                      {item.tokenAmount}
                                    </Typography>
                                  </Fragment>
                                }
                              />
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
            </Box>
          }
        </TabPanel>
        <TabPanel value={tabValue} index={1} dir={theme.direction}>
          <NftListComponent searchNft={searchNft} tabValue={tabValue}></NftListComponent>
        </TabPanel>
        <TabPanel value={tabValue} index={2} dir={theme.direction}>
          Item Three
        </TabPanel>
      </SwipeableViews>
      <TokenManage anchorEl={anchorEl} close={handlePopoverClose} reset={handleReset}></TokenManage>
    </Box>
  );
};
