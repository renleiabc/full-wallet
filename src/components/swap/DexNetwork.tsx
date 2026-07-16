import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  changeBest,
  changeTokenUnit,
  dexTypeSlice,
  isBestSlice,
  okxMinAmountSlice,
  okxSwapSlice,
  okxTokenUnitSlice,
  oneinchMinAmountSlice,
  oneinchSwapSlice,
  oneinchTokenUnitSlice,
  selectData
} from '@/store/swap';
import { Box } from '@mui/material';
import { useEffect } from 'react';
import DexItem from './DexItem';
import DexList from './DexList';

const DexNetwork = ({ ecoValue, slippage }: { ecoValue: string; slippage: string }) => {
  const dispatch = useAppDispatch();
  const okxSwap = useAppSelector(okxSwapSlice);
  const oneinchSwap = useAppSelector(oneinchSwapSlice);
  const dexType = useAppSelector(dexTypeSlice);
  const isBest = useAppSelector(isBestSlice);
  console.log('🚀 ~ file: DexNetwork.tsx:26 ~ DexNetwork ~ isBest:', isBest);
  const okxMinAmount = useAppSelector(okxMinAmountSlice);
  const okxTokenUnit = useAppSelector(okxTokenUnitSlice);
  const oneinchMinAmount = useAppSelector(oneinchMinAmountSlice);
  const oneinchTokenUnit = useAppSelector(oneinchTokenUnitSlice);
  useEffect(() => {
    dispatch(changeBest(slippage));
    dispatch(changeTokenUnit(ecoValue));
    dispatch(selectData());
  }, [dispatch, ecoValue, slippage]);
  return (
    <Box>
      {dexType === 0 ? (
        <>
          {isBest ? (
            <>
              {oneinchSwap ? (
                <DexItem
                  logoUrl="https://static.coinall.ltd/cdn/web3/dex/onswap/1inch.png"
                  name={'1inch'}
                  isBest={isBest}
                  fromTokenSymbol={oneinchSwap.srcToken.symbol}
                  toTokenSymbol={oneinchSwap.dstToken.symbol}
                  minAmount={oneinchMinAmount}
                  tokenUnit={oneinchTokenUnit}
                  slippage={slippage}></DexItem>
              ) : (
                ''
              )}
            </>
          ) : (
            <>
              {okxSwap ? (
                <DexItem
                  logoUrl="https://static.coinall.ltd/cdn/web3/dex/onswap/okx.png"
                  isBest={!isBest}
                  name={'OKX DEX'}
                  fromTokenSymbol={okxSwap[0].routerResult.fromToken.tokenSymbol}
                  toTokenSymbol={okxSwap[0].routerResult.toToken.tokenSymbol}
                  minAmount={okxMinAmount}
                  tokenUnit={okxTokenUnit}
                  slippage={slippage}></DexItem>
              ) : (
                ''
              )}
            </>
          )}
        </>
      ) : dexType === 1 ? (
        <>
          {oneinchSwap ? (
            <DexItem
              logoUrl="https://static.coinall.ltd/cdn/web3/dex/onswap/1inch.png"
              isBest={!isBest}
              name={'1inch'}
              fromTokenSymbol={oneinchSwap.srcToken.symbol}
              toTokenSymbol={oneinchSwap.dstToken.symbol}
              minAmount={oneinchMinAmount}
              tokenUnit={oneinchTokenUnit}
              slippage={slippage}></DexItem>
          ) : (
            ''
          )}
        </>
      ) : (
        <>
          {okxSwap ? (
            <DexItem
              logoUrl="https://static.coinall.ltd/cdn/web3/dex/onswap/okx.png"
              isBest={isBest}
              name={'OKX DEX'}
              fromTokenSymbol={okxSwap[0].routerResult.fromToken.tokenSymbol}
              toTokenSymbol={okxSwap[0].routerResult.toToken.tokenSymbol}
              minAmount={okxMinAmount}
              tokenUnit={okxTokenUnit}
              slippage={slippage}></DexItem>
          ) : (
            ''
          )}
        </>
      )}
      <DexList></DexList>
    </Box>
  );
};
export default DexNetwork;
