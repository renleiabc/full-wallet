import ChainContext from '@/components/drawer/ChainContext';
import { ChainType, ChainTypeList, TokenBalanceDetail } from '@/dataType';
import util from '@/plugins/util';
import CheckIcon from '@mui/icons-material/Check';
import { Box, Button, FormControlLabel, ListItemIcon, Popover, Switch, TextField, Typography } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import * as React from 'react';
import { memo, MouseEvent, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { createSearchParams, useNavigate, useParams } from 'react-router-dom';
import MutiContext from './MutiContext';

const MenuToken = () => {
  const { t } = useTranslation();
  const { mutiDetails, multiId } = useContext(MutiContext);
  console.log('🚀 ~ file: MenuToken.tsx:19 ~ MenuToken ~ mutiDetails:', mutiDetails);
  const [all, setAll] = useState<ChainTypeList | null>(null);
  const [allChain, setAllChain] = useState<ChainTypeList | null>(null);
  const [search, setSearch] = useState('');
  const { chainList } = useContext(ChainContext);
  const navigate = useNavigate();
  const { name } = useParams();
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover-token' : undefined;
  const handleClose = () => {
    setAnchorEl(null);
  };
  console.log('🚀 ~ file: AllChain.tsx:20 ~ AllChain ~ name:', name);
  const allNetwork = useMemo(() => {
    const obj: ChainType = {
      isCheck: true,
      isDisabled: multiId ? false : true,
      chainId: 'all',
      tokenId: 0,
      decimals: 0,
      logoUrl: '',
      name: t('assets.chain'),
      symbol: ''
    };
    return obj;
  }, [multiId, t]);
  const handleGetAllChains = useCallback(() => {
    if (multiId) {
      if (chainList) {
        const arr = chainList.map((item: ChainType) => {
          const obj =
            mutiDetails &&
            mutiDetails.tokenBalanceDetail.find((ele: TokenBalanceDetail) => item.name === ele.chainName);
          if (obj) {
            item.isDisabled = false;
            item.tokenId = obj.tokenId;
          } else {
            item.isDisabled = true;
          }
          item.isCheck = true;
          return item;
        });
        console.log('🚀 ~ file: MenuToken.tsx:43 ~ arr ~ arr:', arr);
        setAllChain(arr);
        setAll(arr);
      }
    } else {
      if (chainList) {
        const arr = chainList.map((item: ChainType) => {
          if (util.clearEmpty(item.name) === name) {
            item.isDisabled = false;
          } else {
            item.isDisabled = true;
          }
          item.isCheck = true;
          return item;
        });
        console.log('🚀 ~ file: MenuToken.tsx:43 ~ arr ~ arr:', arr);
        setAllChain(arr);
        setAll(arr);
      }
    }
  }, [chainList, mutiDetails, name, multiId]);
  const handleChangeChain = (item: ChainType) => {
    if (item.chainId === 'all') {
      navigate({
        pathname: `/assets/details`,
        search: `?${createSearchParams({
          query: encodeURIComponent(
            JSON.stringify({
              multiId: multiId
            })
          )
        })}`
      });
    } else {
      if (multiId) {
        navigate({
          pathname: `/assets/details/${util.clearEmpty(item.name)}/${item.chainId}/${item.tokenId}`,
          search: `?${createSearchParams({
            query: encodeURIComponent(
              JSON.stringify({
                multiId: multiId
              })
            )
          })}`
        });
      } else {
        navigate(
          {
            pathname: `/assets/details/${util.clearEmpty(item.name)}/${item.chainId}/${item.tokenId}`
          },
          { replace: true }
        );
      }
    }
  };
  useEffect(() => {
    handleGetAllChains();
  }, [handleGetAllChains]);
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    console.log(value);
    setSearch(value);
    if (value) {
      const keywords = value.toLocaleLowerCase();
      const arr = allChain!.filter((item: ChainType) => item.name.toLocaleLowerCase().includes(keywords));
      console.log('🚀 ~ file: MenuChain.tsx:79 ~ handleSearch ~ arr:', arr);
      setAllChain([...arr]);
    } else {
      setAllChain([...all!]);
    }
  };
  const handleShowChain = (event: MouseEvent<HTMLButtonElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    console.log('🚀 ~ file: MenuChain.tsx:55 ~ handleShowChain ~ event:', event);
  };
  const handleSwitchChange = (item: ChainType, boo: boolean) => {
    console.log('🚀 ~ file: MenuChain.tsx:64 ~ handleSwitchChange ~ item:', item);
    const arr = allChain?.map((ele: ChainType) => {
      if (ele.chainId === item.chainId) {
        ele.isCheck = boo;
      }
      return ele;
    });
    console.log('🚀 ~ file: MenuToken.tsx:95 ~ arr ~ arr:', arr);
    setAllChain(() => [...arr!]);
  };
  return (
    <Box display="flex">
      <Box sx={{ width: '100%', maxWidth: 240, bgcolor: 'background.paper' }}>
        <List
          sx={{
            width: '100%',
            bgcolor: 'background.paper',
            position: 'relative',
            overflow: 'auto',
            /*  maxHeight: '50vh', */
            '& ul': { padding: 0 }
          }}
          subheader={<li />}>
          <ListItem>
            <Box mb={3}>
              <ListItemButton
                disabled={allNetwork.isDisabled}
                sx={{
                  bgcolor:
                    allNetwork.chainId === 'all' && !name
                      ? (theme) => theme.palette.surfaceDim.main
                      : util.clearEmpty(allNetwork.name) === name
                        ? (theme) => theme.palette.surfaceDim.main
                        : '',
                  mb: 1
                }}
                onClick={() => {
                  handleChangeChain(allNetwork);
                }}>
                <ListItemIcon>
                  {allNetwork.chainId === 'all' && !name ? (
                    <CheckIcon color="success" />
                  ) : util.clearEmpty(allNetwork.name) === name ? (
                    <CheckIcon color="success" />
                  ) : (
                    ''
                  )}
                </ListItemIcon>
                <ListItemText primary={allNetwork.name} />
                <Button onClick={handleShowChain}>●●●</Button>
              </ListItemButton>
              <TextField
                value={search}
                id="outlined-basic"
                label={t('assets.searchChain')}
                variant="outlined"
                size="small"
                placeholder={t('assets.searchChain')}
                onChange={handleSearch}
              />
            </Box>
          </ListItem>
          {allChain
            ? allChain.map((item: ChainType) => {
                return (
                  <ListItem key={item.chainId}>
                    {item.isCheck ? (
                      <ListItemButton
                        disabled={item.isDisabled}
                        sx={{
                          bgcolor:
                            item.chainId === 'all' && !name
                              ? (theme) => theme.palette.surfaceDim.main
                              : util.clearEmpty(item.name) === name
                                ? (theme) => theme.palette.surfaceDim.main
                                : ''
                        }}
                        onClick={() => {
                          handleChangeChain(item);
                        }}>
                        <ListItemIcon>
                          {item.chainId === 'all' && !name ? (
                            <CheckIcon color="success" />
                          ) : util.clearEmpty(item.name) === name ? (
                            <CheckIcon color="success" />
                          ) : (
                            ''
                          )}
                        </ListItemIcon>
                        <ListItemText primary={item.name} />
                      </ListItemButton>
                    ) : (
                      ''
                    )}
                  </ListItem>
                );
              })
            : ''}
        </List>
      </Box>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}>
        <Box sx={{ p: 2 }}>
          <Box sx={{ px: 2 }}>
            <TextField
              value={search}
              id="outlined-basic"
              label={t('assets.searchChain')}
              variant="outlined"
              size="small"
              placeholder={t('assets.searchChain')}
              onChange={handleSearch}
            />
          </Box>
          <Box sx={{ p: 2, maxHeight: '400px', overflowY: 'auto' }}>
            {allChain
              ? allChain.map((item: ChainType) => {
                  return item.chainId !== 'all' ? (
                    <Box key={item.chainId} mb={1}>
                      <FormControlLabel
                        value="start"
                        control={
                          <Switch
                            disabled={item.isDisabled}
                            color="primary"
                            onChange={(event: React.ChangeEvent<HTMLInputElement>) => {
                              const boo = event.target.checked;
                              handleSwitchChange(item, boo);
                            }}
                            checked={item.isCheck}
                          />
                        }
                        label={
                          <Typography width={150} fontSize={14}>
                            {item.name}
                          </Typography>
                        }
                        labelPlacement="start"
                      />
                    </Box>
                  ) : (
                    ''
                  );
                })
              : ''}
          </Box>
        </Box>
      </Popover>
    </Box>
  );
};

export default memo(MenuToken);
