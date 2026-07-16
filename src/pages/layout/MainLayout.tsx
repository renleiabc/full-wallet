import '@/assets/sass/index.scss';
import ChainContext from '@/components//drawer/ChainContext';
import MainDrawer from '@/components/drawer/MainDrawer';
import { ChainType, ChainTypeList } from '@/dataType';
import { handleAllChains } from '@/plugins/request/api';
import type { SxProps } from '@mui/material';
import { Box, CssBaseline, Paper, useMediaQuery, useTheme } from '@mui/material';
import { FC, useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';

const MainLayout: FC = () => {
  const theme = useTheme();
  const isSmUp = useMediaQuery(theme.breakpoints.up('md'));
  console.log('🚀 ~ file: MainLayout.tsx:38 ~ isSmUp:', isSmUp);
  const isSxUp = useMediaQuery(theme.breakpoints.up('sm'));
  const [chainList, setChainList] = useState<ChainTypeList | null>(null);
  const radiusTop = 20;
  const radiusBottom = isSxUp ? 25 : 0;
  const paperStyle: SxProps = {
    p: isSxUp ? 4 : 2,
    borderTopLeftRadius: radiusTop,
    borderTopRightRadius: radiusTop,
    borderBottomLeftRadius: radiusBottom,
    borderBottomRightRadius: radiusBottom,
    boxShadow: 'none',
    backgroundColor: theme.palette.surfaceBright.light,
    mt: '64px',
    minHeight: 'calc(90vh - 64px)'
  };
  const handleGetAllChains = useCallback(async () => {
    const res = await handleAllChains('all_chains');
    if (res) {
      const arr = res.map((item: ChainType) => {
        item.isCheck = true;
        return item;
      });
      setChainList(arr!);
    }
  }, []);
  useEffect(() => {
    handleGetAllChains();
  }, [handleGetAllChains]);
  return (
    <ChainContext.Provider value={{ chainList }}>
      <Box sx={{ width: { xs: '95%', md: '95%' }, m: 'auto' }}>
        <CssBaseline />
        <MainDrawer></MainDrawer>
        <Paper sx={paperStyle}>
          <Outlet />
        </Paper>
        {/*   <Box component="footer" height="10vh">
        footers
      </Box> */}
      </Box>
    </ChainContext.Provider>
  );
};

export default MainLayout;
