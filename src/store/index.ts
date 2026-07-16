import type { Action, ThunkAction } from '@reduxjs/toolkit';
import { configureStore } from '@reduxjs/toolkit';
import langReducer from './lang';
import swapReducer from './swap';
import walletReducer from './wallet';
export const store = configureStore({
  reducer: {
    lang: langReducer,
    wallet: walletReducer,
    swap: swapReducer
  }
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootState, unknown, Action<string>>;
