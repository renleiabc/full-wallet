import { AddressItem } from '@/dataType';
import { useAddressNotes } from '@/hooks';
import CloseIcon from '@mui/icons-material/Close';
import { Box, IconButton, List, ListItem, Popover, Stack, Typography } from '@mui/material';
import { memo, useMemo } from 'react';
import { useTranslation } from 'react-i18next';

const AddressNote = ({
  addressAnchorEl,
  close,
  getAccount,
  name
}: {
  addressAnchorEl: HTMLButtonElement | null;
  close: () => void;
  getAccount: (_toAddress: string) => void;
  name: string;
}) => {
  const { addressNotes } = useAddressNotes(name);
  const { t } = useTranslation();
  const idOpen = useMemo(() => {
    return {
      id: addressAnchorEl ? 'simple-popover-address' : undefined,
      open: Boolean(addressAnchorEl)
    };
  }, [addressAnchorEl]);
  const handlePopoverClose = () => {
    close();
  };
  const handleChooseAcount = (item: AddressItem) => {
    getAccount(item.toAddress);
  };
  return (
    <>
      <Popover
        id={idOpen.id}
        open={idOpen.open}
        anchorEl={addressAnchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center'
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'center'
        }}>
        <Box sx={{ p: 2, height: 400 }} width={350}>
          <Stack direction="row" alignItems="center" justifyContent="center" position="relative">
            <Typography fontWeight="bold" textAlign="center">
              {t('assets.addressBox')}
            </Typography>
            <IconButton
              color="secondary"
              aria-label="add an alarm"
              sx={{ position: 'absolute', right: 0 }}
              onClick={() => {
                close();
              }}>
              <CloseIcon />
            </IconButton>
          </Stack>
          <List>
            {addressNotes.length ? (
              addressNotes.map((item: AddressItem) => {
                return (
                  <ListItem
                    key={item.id}
                    sx={{ flexWrap: 'wrap', borderBottom: 1, py: 1, px: 0, cursor: 'pointer' }}
                    onClick={() => {
                      handleChooseAcount(item);
                    }}>
                    <Typography variant="body2" sx={{ fontSize: 12, width: '100%', pb: 0.5 }}>
                      {item.toAddress}
                    </Typography>
                    <Stack sx={{ width: '100%' }} direction="row">
                      <Typography variant="body2" sx={{ fontSize: 12 }}>
                        on {item.time} at
                      </Typography>
                      <Typography variant="body2" sx={{ fontSize: 12, textTransform: 'capitalize', ml: 0.5 }}>
                        {item.chainName}
                      </Typography>
                    </Stack>
                  </ListItem>
                );
              })
            ) : (
              <ListItem sx={{ justifyContent: 'center', my: 5 }}>{t('login.no')}</ListItem>
            )}
          </List>
        </Box>
      </Popover>
    </>
  );
};

export default memo(AddressNote);
