import ChainContext from '@/components/drawer/ChainContext';
import { ChainType, ChainTypeList } from '@/dataType';
import util from '@/plugins/util';
import CheckIcon from '@mui/icons-material/Check';
import { Box, Button, FormControlLabel, ListItemIcon, Popover, Switch, TextField, Typography } from '@mui/material';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import * as React from 'react';
import { ChangeEvent, memo, MouseEvent, useCallback, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';

const MenuChain = () => {
  const { t } = useTranslation();
  const [all, setAll] = useState<ChainTypeList | null>(null);
  const [allChain, setAllChain] = useState<ChainTypeList | null>(null);
  const { chainList } = useContext(ChainContext);
  const navigate = useNavigate();
  const { name } = useParams();
  const [search, setSearch] = useState('');
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(null);
  const allNetwork = {
    isCheck: true,
    chainId: 'all',
    tokenId: 0,
    decimals: 0,
    logoUrl: '',
    name: t('assets.chain'),
    symbol: ''
  };
  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;
  console.log('🚀 ~ file: AllChain.tsx:20 ~ AllChain ~ name:', name);
  const handleGetAllChains = useCallback(async () => {
    if (chainList) {
      const arr = chainList.map((item: ChainType) => {
        item.isCheck = true;
        return item;
      });
      setAll(arr);
      setAllChain(arr!);
    }
  }, [chainList]);
  const handleChangeChain = (item: ChainType) => {
    if (item.chainId === 'all') {
      navigate(`/assets/content`);
    } else {
      navigate(`/assets/content/${util.clearEmpty(item.name)}/${item.chainId}`);
    }
  };
  useEffect(() => {
    handleGetAllChains();
  }, [handleGetAllChains]);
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
    setAllChain(() => [...arr!]);
  };
  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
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
  return (
    <Box display="flex">
      <Box sx={{ width: '100%', minWidth: 240, bgcolor: 'background.paper' }}>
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
                            color="primary"
                            onChange={(event: ChangeEvent<HTMLInputElement>) => {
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

export default memo(MenuChain);
