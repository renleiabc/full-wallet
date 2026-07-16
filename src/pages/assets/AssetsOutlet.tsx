import { Box, Divider } from '@mui/material';
import { Outlet } from 'react-router-dom';
import MenuChain from './componments/MenuChain';
export const Component = () => {
  return (
    <Box display="flex">
      <MenuChain></MenuChain>
      <Divider orientation="vertical" variant="middle" flexItem />
      <Box sx={{ ml: 5, flex: 1 }}>
        <Outlet />
      </Box>
    </Box>
  );
};

Component.displayName = 'AssetsPage';
