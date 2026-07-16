import MenuIcon from '@mui/icons-material/Menu';
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import {
  AppBar,
  Badge,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography
} from '@mui/material';
import { FC, memo, useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import AccountSetting from './AccountSetting';

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
}
const drawerWidth = 240;
type linkType = {
  key: number;
  text: string;
  href: string;
  active: string;
  isOpen?: boolean;
};
const LINKS: linkType[] = [
  { key: 1, text: 'nav.panel', href: '/', active: 'panel' },
  { key: 2, text: 'nav.assets', href: '/assets', active: 'assets' },
  {
    key: 3,
    text: 'assets.swap',
    href: '/swap',
    active: 'swap'
  },
  {
    key: 4,
    text: 'nav.blockChain',
    href: '/blockChain',
    active: 'blockChain'
  },
  /* {
    key: 5,
    text: 'nav.community',
    href: '/community',
    active: 'community'
  },
  {
    key: 6,
    text: 'nav.colorSystem',
    href: '/colorSystem',
    active: 'colorSystem'
  }, */
  {
    key: 7,
    text: '',
    href: '/message',
    active: 'message'
  }
];
const MainDrawer: FC = (props: Props) => {
  const { window } = props;
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedIndex, setSelectedIndex] = useState('panel');
  const handleRouteChange = useCallback((path: string) => {
    console.log('🚀 ~ file: MainDrawer.tsx:80 ~ handleRouteChange ~ path:', path);
    const obj = LINKS.find((item: linkType) => {
      return path.includes(item.active);
    });
    if (obj) {
      setSelectedIndex(obj.active);
    } else {
      setSelectedIndex('');
    }
  }, []);
  console.log('🚀 ~ file: MainDrawer.tsx:79 ~ location:', location);
  useEffect(() => {
    handleRouteChange(location.pathname);
    console.log(location.pathname);
    if (location.pathname === '/') {
      navigate('/panel', { replace: true });
    }
  }, [handleRouteChange, location.pathname, navigate]);
  const handleDrawerToggle = () => {
    setMobileOpen((prevState) => !prevState);
  };
  const container = window !== undefined ? () => window().document.body : undefined;
  return (
    <Box>
      <AppBar component="nav">
        <Toolbar sx={{ width: { xs: '95%', md: '95%' }, m: 'auto', p: { xs: 0 } }}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: { xs: 'none', sm: 'flex' }, width: '100%', alignItems: 'center' }}>
            <Box
              component={Link}
              to="/"
              sx={{
                display: { xs: 'none', sm: 'block' },
                mr: 'auto',
                color: (theme) => theme.palette.onSurface.main,
                fontSize: 16
              }}>
              <Toolbar sx={{ px: { xs: 0 } }}>
                <Box
                  component="img"
                  sx={{
                    width: 250
                  }}
                  alt="logo."
                  src="/logo.png"
                />
              </Toolbar>
            </Box>
            {LINKS.map((item: linkType) =>
              item.key === 7 ? (
                <IconButton
                  key={item.key}
                  component={Link}
                  to={item.href}
                  className={item.active === selectedIndex ? 'active' : ''}
                  sx={{
                    textTransform: 'capitalize',
                    ml: 'auto'
                  }}>
                  <Badge
                    badgeContent={2}
                    color="success"
                    max={99}
                    sx={{
                      '& .MuiBadge-badge': {
                        right: 3,
                        top: 5,
                        padding: 0
                      }
                    }}>
                    <NotificationsNoneOutlinedIcon fontSize="large" color="info" />
                  </Badge>
                </IconButton>
              ) : (
                <Button
                  key={item.key}
                  component={Link}
                  to={item.href}
                  className={item.active === selectedIndex ? 'active' : ''}
                  sx={{
                    textTransform: 'capitalize'
                  }}>
                  {t(item.text)}
                </Button>
              )
            )}
            <AccountSetting></AccountSetting>
          </Box>
        </Toolbar>
      </AppBar>
      <nav>
        <Drawer
          container={container}
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth }
          }}>
          <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ my: 2 }}>
              {t('assets.multi')}
            </Typography>
            <Divider />
            <List>
              {LINKS.map((item: linkType) => (
                <ListItem key={item.key}>
                  <ListItemButton
                    sx={{ textAlign: 'center' }}
                    component={Link}
                    to={item.href}
                    selected={selectedIndex === item.active}>
                    <ListItemText primary={t(item.text)} sx={{ fontSize: 16 }} />
                  </ListItemButton>
                </ListItem>
              ))}
            </List>
          </Box>
        </Drawer>
      </nav>
    </Box>
  );
};

export default memo(MainDrawer);
