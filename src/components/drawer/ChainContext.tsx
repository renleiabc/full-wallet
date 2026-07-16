import { createContext } from 'react';
import { ChainTypeList } from '@/dataType';
export interface ChainContextType {
  chainList: ChainTypeList | null;
}

const ChainContext = createContext<ChainContextType>({
  chainList: []
});
export default ChainContext;
