import { ChainsItem, DappTypeItem, DappTypeList, TypeItem } from '@/dataType';
import ImageIcon from '@mui/icons-material/Image';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import TelegramIcon from '@mui/icons-material/Telegram';
import TwitterIcon from '@mui/icons-material/Twitter';
import { Avatar, Box, Button, IconButton, List, ListItem, ListItemText, Stack, Typography } from '@mui/material';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const SideRecommend = ({ typeDetails, dappType }: { typeDetails: TypeItem; dappType: DappTypeList }) => {
  console.log('🚀 ~ file: SideRecommend.tsx:10 ~ SideRecommend ~ dappType:', dappType);
  const { t } = useTranslation();
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between">
        <Box>
          <Stack direction="row" alignItems="center" mb={2}>
            <Avatar src={typeDetails.logoUrl} sx={{ width: 30, height: 30, mr: 1 }}></Avatar>
            <Typography variant="h6" fontWeight="bolder">
              {typeDetails.name}
            </Typography>
          </Stack>
          <Typography variant="body2" mb={3}>
            {typeDetails.introduction}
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
          {dappType.map((item: DappTypeItem) => {
            return (
              <ListItem
                key={item.id}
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
                        <Avatar src={item.logoUrl} sx={{ width: 80, height: 80 }}></Avatar>
                      ) : (
                        <Avatar sx={{ width: 60, height: 60 }}>
                          <ImageIcon fontSize="small" />
                        </Avatar>
                      )}
                      <Box sx={{ ml: 1 }}>
                        <ListItemText
                          primary={item.name}
                          sx={{
                            mb: 1,
                            '& .MuiTypography-root ': {
                              fontWeight: 'bolder'
                            }
                          }}
                        />
                        <Stack direction="row">
                          {item.chains.map((chain: ChainsItem) => {
                            return (
                              <Box key={chain.chainId} sx={{ mr: 1 }}>
                                {chain.logoUrl ? (
                                  <Avatar src={chain.logoUrl} sx={{ width: 30, height: 30 }}></Avatar>
                                ) : (
                                  <Avatar sx={{ width: 30, height: 30 }}>
                                    <ImageIcon fontSize="small" />
                                  </Avatar>
                                )}
                              </Box>
                            );
                          })}
                        </Stack>
                      </Box>
                    </Stack>
                    {/*  <Button variant="outlined" sx={{ ml: 1 }}>
                      {item.type}
                    </Button> */}
                  </Stack>
                  <Typography variant="body1" mb={2}>
                    {item.introduction}
                  </Typography>
                  <Stack direction="row" justifyContent="flex-end">
                    <IconButton color="primary" target="_blank" component={Link} to={item.social.telegram} size="small">
                      <TelegramIcon />
                    </IconButton>
                    <IconButton
                      color="primary"
                      sx={{ mx: 2 }}
                      target="_blank"
                      component={Link}
                      to={item.social.twitter}
                      size="small">
                      <TwitterIcon />
                    </IconButton>
                    <IconButton color="primary" target="_blank" component={Link} to={item.social.linkedIn} size="small">
                      <LinkedInIcon />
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

export default SideRecommend;
