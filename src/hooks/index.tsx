import {
  AccountItem,
  AddressList,
  AssetsCommonAll,
  ChainType,
  ChainTypeList,
  TokenBalanceDetail,
  WalletData,
  WalletItem
} from '@/dataType';
import { handleWalletInfo } from '@/plugins/chain/wallet';
import { handleSecondMinutePlus } from '@/plugins/day';
import util from '@/plugins/util';
import { useCallback, useEffect, useRef, useState } from 'react';
export interface UseRefParams {
  fn: (_args: any) => void;
  timer: ReturnType<typeof setTimeout> | null;
}
// React anti shake function
export const useDebounce = (fn: (_args: any) => void, delay = 2000) => {
  const { current } = useRef<UseRefParams>({ fn, timer: null });
  useEffect(() => {
    current.fn = fn;
  }, [current, fn]);
  return useCallback(
    (args: any) => {
      console.log('🚀 ~ file: index.tsx:14 ~ useDebounce ~ args:', args);
      if (current.timer) {
        clearTimeout(current.timer);
      }
      current.timer = setTimeout(() => {
        current.fn(args);
      }, delay);
    },
    [current, delay]
  );
};
// React throttling function
export const useThrottle = (fn: (_args: any) => void, delay = 2000) => {
  const { current } = useRef<UseRefParams>({ fn, timer: null });
  useEffect(
    function () {
      current.fn = fn;
    },
    [current, fn]
  );
  return useCallback(
    function f(args: any) {
      if (!current.timer) {
        current.timer = setTimeout(() => {
          current.timer = null;
        }, delay);
        current.fn(args);
      }
    },
    [current, delay]
  );
};
// get current wallet
export const useCurrent = () => {
  const [current, setCurrent] = useState<AccountItem | null>(null);
  useEffect(() => {
    const walletData = util.getCache('current');
    setCurrent(walletData);
  }, []);
  return current;
};
// get current wallet
export const useWalletCurrent = () => {
  const [walletCurrent, setWalletCurrent] = useState<WalletItem | null>(null);
  useEffect(() => {
    const walletData = util.getCache('walletCurrent');
    setWalletCurrent(walletData);
  }, []);
  return walletCurrent;
};
// get wallet info hooks
export const useWalletInfo = (name: string) => {
  const [walletInfo, setWelletInfo] = useState<WalletData | null>(null);
  const walletCurrent = useWalletCurrent();
  const handleGetWalletInfo = useCallback(async () => {
    if (walletCurrent) {
      const info = await handleWalletInfo(name, walletCurrent!.index, walletCurrent!.mnemonic);
      return info;
    } else {
      return null;
    }
  }, [name, walletCurrent]);
  useEffect(() => {
    const handleFetchWallet = async () => {
      const info = await handleGetWalletInfo();
      if (info) {
        setWelletInfo(info as WalletData);
      }
    };
    handleFetchWallet();
  }, [handleGetWalletInfo]);
  return walletInfo;
};
// get token details
export const useTokenInfo = (mutiDetails: AssetsCommonAll | null, tokenId: number) => {
  const [tokenInfo, setTokenInfo] = useState<TokenBalanceDetail | null>(null);
  useEffect(() => {
    if (mutiDetails) {
      const obj = mutiDetails.tokenBalanceDetail.find((item: TokenBalanceDetail) => item.tokenId === tokenId);
      if (obj) {
        setTokenInfo(obj);
      }
    }
  }, [mutiDetails, tokenId]);
  return tokenInfo;
};
// get token details
export const useChainInfo = (chainList: ChainTypeList | null, chainId: number) => {
  const [chainInfo, setChainInfo] = useState<ChainType | null>(null);
  useEffect(() => {
    if (chainList) {
      const obj = chainList.find((item: ChainType) => item.chainId === chainId);
      if (obj) {
        setChainInfo(obj);
      }
    }
  }, [chainId, chainList]);
  return chainInfo;
};
export const useAddressNotes = (name: string) => {
  const walletInfo = useWalletInfo(name);
  const [addressNotes, setAddressNotes] = useState<AddressList>([]);
  useEffect(() => {
    if (walletInfo) {
      const addressData = util.getCache(walletInfo!.address);
      if (addressData) {
        setAddressNotes(addressData);
      }
    }
  }, [walletInfo]);
  const addAddress = (toAddress: string) => {
    const time = handleSecondMinutePlus(new Date().getTime());
    const obj = {
      id: util.uuid(),
      toAddress,
      chainName: name,
      time
    };
    addressNotes.push(obj);
    setAddressNotes([...addressNotes]);
    util.setCache(walletInfo!.address, addressNotes);
  };
  return { addressNotes, addAddress };
};
