import { DappTypeList, TypeItem, TypeList } from '@/dataType';
import { handleDappFind, handleTypeList } from '@/plugins/request/api';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import CheckIcon from '@mui/icons-material/Check';
import {
  Box,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Stack,
  Typography
} from '@mui/material';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import MultCarousel from './components/MultCarousel';
import SideRecommend from './components/SideRecommend';
export const Component = () => {
  const { t } = useTranslation();
  const [sideList, setSideList] = useState<TypeList | null>(null);
  const [typeDetails, setTypeDetails] = useState<TypeItem | null>(null);
  const [dappType, setDappType] = useState<DappTypeList | null>(null);
  const handleGetTypeList = useCallback(async () => {
    const res = await handleTypeList();
    console.log('🚀 ~ file: BlockChain.tsx:85 ~ handleGetTypeList ~ res:', res);
    if (res) {
      const arr = res.map((ele: TypeItem) => {
        ele.isSelect = false;
        if (ele.name === 'Hot') {
          ele.isSelect = true;
          setTypeDetails(ele);
          return ele;
        }
        return ele;
      });
      setSideList(arr);
    }
  }, []);
  useEffect(() => {
    handleGetTypeList();
  }, [handleGetTypeList]);
  const dappTypeParams = useMemo(() => {
    return {
      type: typeDetails ? typeDetails.name : 'Hot'
    };
  }, [typeDetails]);
  const handleGetDapp = useCallback(async () => {
    const res = await handleDappFind(dappTypeParams);

    setDappType(res);
  }, [dappTypeParams]);
  useEffect(() => {
    handleGetDapp();
  }, [handleGetDapp]);
  const handleChangeSide = (item: TypeItem) => {
    console.log('🚀 ~ file: BlockChain.tsx:77 ~ handleChangeSide ~ item:', item);
    if (sideList) {
      const arr = sideList.map((ele: TypeItem) => {
        if (ele.name === item.name) {
          ele.isSelect = true;
          return ele;
        } else {
          ele.isSelect = false;
          return ele;
        }
      });
      setSideList(() => {
        return [...arr];
      });
      setTypeDetails(item);
    }
  };

  return (
    <Box>
      <Typography variant="h5" mb={5}>
        {t('nav.blockChain')}
      </Typography>
      <Stack
        direction="row"
        width="100%"
        justifyContent="space-between"
        alignItems="center"
        sx={{ position: 'relative', mb: 5 }}
        height="100%">
        <Box width="48%">
          <MultCarousel></MultCarousel>
        </Box>
        <Box width="48%">
          <Typography variant="h6" mb={2}>
            {t('block.dapp')}
          </Typography>
          <Typography>{t('block.select')}</Typography>
          <Button
            sx={{ position: 'absolute', bottom: 30, right: 0 }}
            target="_blank"
            component={Link}
            to="https://www.google.com"
            size="large"
            endIcon={<ArrowForwardIcon />}>
            {t('block.quality')}
          </Button>
        </Box>
      </Stack>
      <Stack direction="row">
        <Box sx={{ width: 240, bgcolor: 'background.paper' }}>
          <List
            sx={{
              width: '100%',
              bgcolor: 'background.paper',
              position: 'relative',
              overflow: 'auto',
              '& ul': { padding: 0 }
            }}
            subheader={<li />}>
            {sideList
              ? sideList.map((item: TypeItem) => {
                  return (
                    <ListItem key={item.name}>
                      <ListItemButton
                        sx={{
                          bgcolor: item.isSelect ? (theme) => theme.palette.surfaceDim.main : ''
                        }}
                        onClick={() => {
                          handleChangeSide(item);
                        }}>
                        <ListItemIcon>{item.isSelect ? <CheckIcon color="success" /> : ''}</ListItemIcon>
                        <ListItemText primary={item.name} />
                      </ListItemButton>
                    </ListItem>
                  );
                })
              : ''}
          </List>
        </Box>
        <Box flex={1}>
          {dappType && typeDetails ? (
            <SideRecommend typeDetails={typeDetails} dappType={dappType} />
          ) : (
            <Typography>{t('login.no')}</Typography>
          )}
        </Box>
      </Stack>
    </Box>
  );
};

Component.displayName = 'BlockChainPage';
