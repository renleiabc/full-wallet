import { AssetsCommonAll } from '@/dataType';
import { createContext } from 'react';
export interface ChainContextType {
  mutiDetails: AssetsCommonAll | null;
  multiId: number;
  tokenId: number;
  chainId: number;
  name: string;
}

const chainContext = createContext<ChainContextType>({
  mutiDetails: null,
  multiId: 0,
  tokenId: 0,
  chainId: 0,
  name: ''
});
export default chainContext;
