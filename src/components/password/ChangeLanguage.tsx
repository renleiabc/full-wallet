import { Autocomplete, TextField, ListItem, Typography, ListItemText } from '@mui/material';
import CheckIcon from '@mui/icons-material/Check';
import { valueData, localeData, langValue } from '@/store/lang';
import { arrLang } from '@/lang/config';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useTranslation } from 'react-i18next';

const ChangeLanguage = () => {
  const { i18n } = useTranslation();
  const dispatch = useAppDispatch();
  const value = useAppSelector(langValue);
  const handleChangeLang = (item: { label: string; value: string }) => {
    i18n.changeLanguage(item.value);
    dispatch(valueData(item.value));
    dispatch(localeData(item.value));
    localStorage.setItem('lang', item.value);
  };
  return (
    <>
      <Autocomplete
        freeSolo
        id="language-change"
        sx={{ width: 300 }}
        size="small"
        value={arrLang.find((item: { label: string; value: string }) => {
          return item.value === value;
        })}
        options={arrLang}
        getOptionLabel={(option: any) => {
          return option.label;
        }}
        onChange={(_event: any, newValue: any) => {
          handleChangeLang(newValue);
        }}
        disableClearable
        clearIcon=""
        renderInput={(params) => (
          <TextField
            variant="outlined"
            className="team-search"
            {...params}
            /* label="Search input" */
            InputProps={{
              ...params.InputProps,
              type: 'search'
            }}
          />
        )}
        renderOption={(props, item: { label: string; value: string }) => {
          return (
            <ListItem {...props}>
              {value === item.value ? (
                <CheckIcon color="success" />
              ) : (
                <Typography fontSize={20} width={20}></Typography>
              )}
              <ListItemText primary={item.label} sx={{ ml: 1 }} />
            </ListItem>
          );
        }}
      />
    </>
  );
};
export default ChangeLanguage;
