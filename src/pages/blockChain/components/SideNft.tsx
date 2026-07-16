import ImageIcon from '@mui/icons-material/Image';
import InstagramIcon from '@mui/icons-material/Instagram';
import TelegramIcon from '@mui/icons-material/Telegram';
import TwitterIcon from '@mui/icons-material/Twitter';
import { Avatar, Box, Button, IconButton, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
const SideNft = () => {
  const { t } = useTranslation();
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between">
        <Box>
          <Typography variant="h6" mb={1} fontWeight="bolder">
            NFT
          </Typography>
          <Typography variant="body2" mb={3}>
            {t('block.dex')}
          </Typography>
        </Box>
        <Box>
          <Button target="_blank" component={Link} to="https://www.google.com" size="small" variant="filled">
            {t('block.all')}
          </Button>
        </Box>
      </Stack>
      <Box>
        <List
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            mb: { xs: 2, md: 3, lg: 5 }
          }}>
          {[1, 2, 3, 4, 5, 6].map((item: number) => {
            return (
              <ListItem
                key={item}
                sx={{
                  width: { sm: '100%', md: '30%' },
                  px: 3,
                  py: 2,
                  backgroundColor: (theme) => theme.palette.surfaceContainer.main,
                  borderRadius: 5,
                  mb: 3,
                  justifyContent: 'space-between'
                }}>
                <Box width="100%">
                  <Stack width="100%" mb={2} direction="row" justifyContent="space-between" alignItems="flex-start">
                    <Stack direction="row" alignItems="center">
                      {item ? (
                        <Avatar
                          src="	https://static.tronscan.org/production/logo/usdj.png"
                          sx={{ width: 80, height: 80 }}></Avatar>
                      ) : (
                        <Avatar sx={{ width: 60, height: 60 }}>
                          <ImageIcon fontSize="small" />
                        </Avatar>
                      )}
                      <Box sx={{ ml: 1 }}>
                        <ListItemText
                          primary={`Dapp名称-${item}`}
                          sx={{
                            mb: 1,
                            '& .MuiTypography-root ': {
                              fontWeight: 'bolder'
                            }
                          }}
                        />
                        <Stack direction="row">
                          <Button variant="outlined">链-1</Button>
                          <Button variant="outlined" sx={{ ml: 1 }}>
                            链-2
                          </Button>
                        </Stack>
                      </Box>
                    </Stack>
                    <Button variant="outlined" sx={{ ml: 1 }}>
                      NFT
                    </Button>
                  </Stack>
                  <Typography variant="body1" mb={2}>
                    Dapp介绍说明内容
                  </Typography>
                  <Stack direction="row" justifyContent="flex-end">
                    <IconButton
                      color="primary"
                      target="_blank"
                      component={Link}
                      to="https://www.google.com"
                      size="small">
                      <TelegramIcon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      sx={{ mx: 2 }}
                      target="_blank"
                      component={Link}
                      to="https://www.google.com"
                      size="small">
                      <TwitterIcon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      target="_blank"
                      component={Link}
                      to="https://www.google.com"
                      size="small">
                      <InstagramIcon />
                    </IconButton>
                  </Stack>
                </Box>
              </ListItem>
            );
          })}
        </List>
      </Box>
    </Box>
  );
};

export default SideNft;
