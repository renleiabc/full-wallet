import { ApproveData, ApproveParams, DexType, StatusType, SwapOksList, SwapOneinch, TxData } from '@/dataType';
import { handleOksDexApprove, handleOksDexSwap, handleOneinchApprove, handleOneinchSwap } from '@/plugins/request/api';
import util from '@/plugins/util';
import type { PayloadAction } from '@reduxjs/toolkit';
import { createAsyncThunk, createEntityAdapter, createSlice } from '@reduxjs/toolkit';
import type { RootState } from './index';

const swapAdapter = createEntityAdapter();
type SwapType = {
  isDrawer: boolean;
  output: string;
  dexType: DexType;
  isBest: boolean;
  okxSwap: SwapOksList | null;
  oneinchSwap: SwapOneinch | null;
  status: StatusType;
  oneinchMinAmount: string;
  okxMinAmount: string;
  okxTokenUnit: string;
  oneinchTokenUnit: string;
  isSelect: boolean;
  tx: TxData | null;
  approveData: ApproveData | null;
};
const initialState = swapAdapter.getInitialState<SwapType>({
  isDrawer: false,
  output: '',
  dexType: 0,
  isBest: false,
  okxSwap: null,
  oneinchSwap: null,
  status: 'idle',
  oneinchMinAmount: '',
  okxMinAmount: '',
  okxTokenUnit: '',
  oneinchTokenUnit: '',
  isSelect: false,
  tx: null,
  approveData: null
});
export const getOkxSwap = createAsyncThunk('swap/okx', async (params: any) => {
  console.log('🚀 ~ file: swap.ts:20 ~ getOkxSwap ~ params:', params);
  const res = await handleOksDexSwap('/swap', {
    chainId: params.chainId,
    amount: params.amount,
    fromTokenAddress: params.fromTokenAddress,
    toTokenAddress: params.toTokenAddress,
    slippage: params.slippage,
    userWalletAddress: params.userWalletAddress
  });
  return res;
});
export const getOneinchSwap = createAsyncThunk('swap/oneinch', async (params: any) => {
  console.log('🚀 ~ file: swap.ts:32 ~ getOneinchSwap ~ params:', params);
  const res = (await handleOneinchSwap(`${params.chain}/swap`, {
    chain: params.chain,
    src: params.src,
    dst: params.dst,
    amount: params.amount,
    from: params.from,
    origin: params.origin,
    slippage: params.slippage, // 滑点 min: 0; max: 50
    includeTokensInfo: true,
    includeProtocols: true,
    includeGas: true,
    allowPartialFill: true,
    disableEstimate: true,
    usePermit2: true
  }))!;
  return res;
});
export const getOkxApprove = createAsyncThunk('swap/okx/approve', async (params: ApproveParams) => {
  const res = await handleOksDexApprove('/approve-transaction', {
    chainId: params.chainId,
    tokenContractAddress: params.tokenAddress,
    approveAmount: params.amountIn
  });
  if (res) {
    return {
      data: res[0].data,
      contractAddress: res[0].dexContractAddress
    };
  }
  return null;
});
export const getOneinchApprove = createAsyncThunk('swap/oneinch/approve', async (params: ApproveParams) => {
  const res = (await handleOneinchApprove(`${params.chainId}/approve/transaction`, {
    chain: params.chainId,
    tokenAddress: params.tokenAddress,
    amount: params.amountIn
  }))!;
  if (res) {
    return {
      data: res.data,
      contractAddress: res.to
    };
  } else {
    return null;
  }
});
export const swapSlice = createSlice({
  name: 'swap',
  initialState,
  // The `reducers` field lets us define reducers and generate associated actions
  reducers: {
    resetSwap(state) {
      state.isDrawer = false;
      state.okxSwap = null;
      state.oneinchSwap = null;
    },
    changeDrawer(state, action: PayloadAction<boolean>) {
      state.isDrawer = action.payload;
      console.log('🚀 ~ file: swap.ts:64 ~ changeDrawer ~ action.payload:', action.payload);
    },
    changeDexType(state, action: PayloadAction<DexType>) {
      state.dexType = action.payload;
    },
    changeBest(state, action: PayloadAction<string>) {
      const { okxSwap, oneinchSwap } = state;
      if (oneinchSwap && okxSwap) {
        const slippage = action.payload;
        const onichOutput = util.formatUnits(oneinchSwap.dstAmount, Number(oneinchSwap.dstToken.decimals));
        state.oneinchMinAmount = util.slippage(onichOutput, slippage);
        const oksOutput = util.formatUnits(
          okxSwap[0].routerResult.toTokenAmount,
          Number(okxSwap[0].routerResult.toToken.decimal)
        );
        state.okxMinAmount = util.slippage(oksOutput, slippage);
        state.isBest = util.comparedTo(onichOutput, oksOutput);
        console.log('🚀 ~ file: swap.ts:92 ~ changeBest ~ state.isBest:', state.isBest);
      }
    },
    changeTokenUnit(state, action: PayloadAction<string>) {
      const { okxSwap, oneinchSwap } = state;
      if (oneinchSwap && okxSwap) {
        const inputValue = action.payload;
        const onichOutput = util.formatUnits(oneinchSwap.dstAmount, Number(oneinchSwap.dstToken.decimals));
        state.oneinchTokenUnit = util.div(onichOutput, inputValue);
        const oksOutput = util.formatUnits(
          okxSwap[0].routerResult.toTokenAmount,
          Number(okxSwap[0].routerResult.toToken.decimal)
        );
        state.okxTokenUnit = util.div(oksOutput, inputValue);
      }
    },
    selectData(state) {
      const { okxSwap, oneinchSwap, dexType, isBest } = state;
      console.log('🚀 ~ file: swap.ts:116 ~ selectData ~ dexType:', dexType);
      if (oneinchSwap && okxSwap) {
        const onichOutput = util.formatUnits(oneinchSwap.dstAmount, Number(oneinchSwap.dstToken.decimals));
        const okxOutput = util.formatUnits(
          okxSwap[0].routerResult.toTokenAmount,
          Number(okxSwap[0].routerResult.toToken.decimal)
        );
        if (dexType === 0) {
          state.isSelect = isBest;
          if (isBest) {
            state.output = onichOutput;
            state.tx = oneinchSwap.tx;
          } else {
            state.output = okxOutput;
            state.tx = okxSwap[0].tx;
          }
        } else if (dexType === 1) {
          state.output = onichOutput;
          state.tx = oneinchSwap.tx;
        } else if (dexType === 2) {
          state.output = okxOutput;
          state.tx = okxSwap[0].tx;
        }
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(getOkxSwap.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getOkxSwap.fulfilled, (state, action) => {
        state.okxSwap = action.payload;
        state.status = 'idle';
      })
      .addCase(getOkxSwap.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(getOneinchSwap.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getOneinchSwap.fulfilled, (state, action) => {
        state.oneinchSwap = action.payload;
        state.status = 'idle';
      })
      .addCase(getOneinchSwap.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(getOkxApprove.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getOkxApprove.fulfilled, (state, action) => {
        state.approveData = action.payload;
        state.status = 'idle';
      })
      .addCase(getOkxApprove.rejected, (state) => {
        state.status = 'failed';
      })
      .addCase(getOneinchApprove.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(getOneinchApprove.fulfilled, (state, action) => {
        state.approveData = action.payload;
        state.status = 'idle';
      })
      .addCase(getOneinchApprove.rejected, (state) => {
        state.status = 'failed';
      });
  }
});
export const { resetSwap, changeDrawer, changeDexType, changeBest, changeTokenUnit, selectData } = swapSlice.actions;
export const isDrawerSlice = (state: RootState) => state.swap.isDrawer;
export const outputSlice = (state: RootState) => state.swap.output;
export const dexTypeSlice = (state: RootState) => state.swap.dexType;
export const okxSwapSlice = (state: RootState) => state.swap.okxSwap;
export const oneinchSwapSlice = (state: RootState) => state.swap.oneinchSwap;
export const isBestSlice = (state: RootState) => state.swap.isBest;
export const okxMinAmountSlice = (state: RootState) => state.swap.okxMinAmount;
export const oneinchMinAmountSlice = (state: RootState) => state.swap.oneinchMinAmount;
export const okxTokenUnitSlice = (state: RootState) => state.swap.okxTokenUnit;
export const oneinchTokenUnitSlice = (state: RootState) => state.swap.oneinchTokenUnit;
export const txSlice = (state: RootState) => state.swap.tx;
export const approveDataSlice = (state: RootState) => state.swap.approveData;
export default swapSlice.reducer;
