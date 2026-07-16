import { AccountType, WalletList } from '@/dataType';
import util from '@/plugins/util';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createEntityAdapter, createSelector, createSlice } from '@reduxjs/toolkit';
import type { RootState } from './index';

const walletList = util.getCache('walletList') || [];
const walletAdapter = createEntityAdapter();
const initialState = walletAdapter.getInitialState({
  list: walletList as WalletList,
  currentAccount: util.getCache('currentAccount') as AccountType,
  currentWellet: util.getCache('currentWellet'),
  loading: 'idle'
});
export const walletSlice = createSlice({
  name: 'wallet',
  initialState,
  reducers: {
    resetWallet: () => initialState,
    walletSetInit: (state) => {
      const list = util.getCache('walletList') || [];
      walletAdapter.setAll(state, list);
    },
    walletUpdateOne: walletAdapter.updateOne,
    walletSetAll: walletAdapter.setAll,
    walletUpdateMany: walletAdapter.updateMany,
    walletListReducers(state, action: PayloadAction<any>) {
      if (state.list.length) {
        state.list.push(action.payload);
      } else {
        state.list = [action.payload];
      }
      walletAdapter.setAll(state, JSON.parse(JSON.stringify(state.list)));
      util.setCache('walletList', JSON.parse(JSON.stringify(state.list)));
    },
    currentAccountReducers(state, action: PayloadAction<AccountType>) {
      state.currentAccount = action.payload;
      util.setCache('currentAccount', JSON.parse(JSON.stringify(action.payload)));
    },
    currentWelletReducers(state, action: PayloadAction<any>) {
      state.currentWellet = action.payload;
      util.setCache('currentWellet', JSON.parse(JSON.stringify(action.payload)));
    },
    welletAllReducers(state, action: PayloadAction<WalletList>) {
      console.log('🚀 ~ file: wallet.ts:38 ~ welletAllReducers ~ action:', action);
      state.list = action.payload;
      util.setCache('walletList', JSON.parse(JSON.stringify(action.payload)));
    }
  }
});
export const {
  resetWallet,
  walletUpdateOne,
  walletUpdateMany,
  walletListReducers,
  currentAccountReducers,
  currentWelletReducers,
  welletAllReducers,
  walletSetAll,
  walletSetInit
} = walletSlice.actions;
export const {
  selectAll: selectAllWallet,
  selectById: selectWalletById,
  selectIds: selectWalletIds
} = walletAdapter.getSelectors((state: RootState) => state.wallet);
export const currentAccount = (state: RootState) => state.wallet.currentAccount;
export const getCurrentWellet = (state: RootState) => state.wallet.currentWellet;
export const getWelletList = (state: RootState) => state.wallet.list;
export const selectFilteredEcoIds = createSelector(
  // Pass our other memoized selector as an input
  [selectAllWallet, (_state, id) => id],
  // And derive data in the output selector
  (filteredEcoData, id) => {
    console.log('🚀 ~ file: wallet.ts:75 ~ filteredEcoData:', filteredEcoData);
    return filteredEcoData.filter((item) => item.id === id);
  }
);
export default walletSlice.reducer;
