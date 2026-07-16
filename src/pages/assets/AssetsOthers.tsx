import SkeletonBox from '@/components/loading/SkeletonBox';
import { AssetsItem, AssetsList } from '@/dataType';
import { handleAssets } from '@/plugins/request/api';
import util from '@/plugins/util';
import ImageIcon from '@mui/icons-material/Image';
import {
  AppBar,
  Avatar,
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
  const { name, chainId } = useParams();
  const navigate = useNavigate();
  const current = util.getCache('current');
  const [assetsList, setAssetsList] = useState<AssetsList | null>(null);
  const [allAssets, setAllAssets] = useState<string | null>('');
  const [search, setSearch] = useState('');
  const [all, setAll] = useState<AssetsList | null>(null);
  const [anchorEl, setAnchorEl] = useState<HTMLButtonElement | null>(null);
  const [tabValue, setTabValue] = useState(0);
  const [isSmall, setIsSmall] = useState(false);
  const [isZero, setIsZero] = useState(false);
  const [searchNft, setSearchNft] = useState('');
  const assetsParams = useMemo(() => {
    return {
      walletId: current.walletId,
      chainIds: [Number(chainId)],
      tokenIds: [],
      hideSmallValue: isSmall,
      hideZeroValue: isZero
    };
  }, [chainId, current.walletId, isSmall, isZero]);
  const handleGetAsset = useCallback(async () => {
    const res = await handleAssets(assetsParams);
    console.log('🚀 ~ file: AssetsOthers.tsx:72 ~ handleGetAsset ~ res:', res);
    if (res) {
      const all = res.reduce((val: any, item: AssetsItem) => {
        return util.fromPuls(val, Number(item.currencyAmount));
      }, 0);
      setAllAssets(util.format(all));
      setAssetsList(res);
      setAll(res);
    } else {
      setAllAssets('');
      setAssetsList([]);
      setAll([]);
    }
  }, [assetsParams]);
  useEffect(() => {
    handleGetAsset();
  }, [handleGetAsset]);
  useEffect(() => {
    setTabValue(0);
  }, [name]);
  const handleTabsChange = (_event: React.SyntheticEvent, newValue: number) => {
    console.log('🚀 ~ file: Assets.tsx:44 ~ handleChange ~ newValue:', newValue);
    setTabValue(newValue);
    setSearchNft('');
  };
  const handleChangeIndex = (index: number) => {
    console.log('🚀 ~ file: Assets.tsx:47 ~ handleChangeIndex ~ index:', index);
    setTabValue(index);
  };
  const handleChainDetails = (item: AssetsItem) => {
    if (item.multiId) {
      navigate({
        pathname: `/assets/details/${util.clearEmpty(item.chainName)}/${item.chainId}/${item.tokenId}`,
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
        pathname: `/assets/details/${util.clearEmpty(item.chainName)}/${item.chainId}/${item.tokenId}`
      });
    }
  };
  const handleOpenPopover = (event: MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handlePopoverClose = () => {
    setAnchorEl(null);
  };
  const handleReset = () => {
    handleGetAsset();
  };
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    console.log(value);
    setSearch(value);
    if (value) {
      const keywords = value.toLocaleLowerCase();
      const arr = assetsList!.filter((item: AssetsItem) => item.symbol.toLocaleLowerCase().includes(keywords));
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
        {tabValue === 0 ? (
          <>
            <Box>
              <TextField
                value={search}
                id="outlined-basic"
                label={t('assets.search')}
                variant="outlined"
                size="small"
                placeholder={t('assets.search')}
                onChange={handleSearch}
              />
              <Button variant="filled" sx={{ ml: 2 }} onClick={handleOpenPopover}>
                {t('assets.token')}
              </Button>
            </Box>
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
                        {assetsList.map((item: AssetsItem) => {
                          return (
                            <ListItem
                              key={item.tokenId}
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
                                {item.logoUrl ? (
                                  <Avatar src={item.logoUrl} sx={{ width: 50, height: 50 }}></Avatar>
                                ) : (
                                  <Avatar sx={{ width: 50, height: 50 }}>
                                    <ImageIcon fontSize="small" />
                                  </Avatar>
                                )}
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
                                      {item.amount}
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
          <NftListComponent searchNft={searchNft} tabValue={tabValue} chainId={Number(chainId)}></NftListComponent>
        </TabPanel>
        <TabPanel value={tabValue} index={2} dir={theme.direction}>
          Item Three
        </TabPanel>
      </SwipeableViews>
      <TokenManage anchorEl={anchorEl} close={handlePopoverClose} reset={handleReset}></TokenManage>
    </Box>
  );
};
Component.displayName = 'AssetsOthersPage';
