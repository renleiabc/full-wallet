import { ISchema } from '@/plugins/lib/field/schema';
import { SignTxParams } from '@okxweb3/coin-base';
import { Int64BE } from 'int64-buffer';
export type env = 'test' | 'production' | 'development';
export type StatusType = 'idle' | 'loading' | 'failed';
export type SwapAddress = {
  chainId: number;
  name: string;
  tokenWETHAddress: string;
  uniswapV2Router02Address: string;
  factoryAddress: string;
};
export type SignTxParam = SignTxParams;
export interface responseData<T> {
  code: number;
  data: T;
  message: string;
}

export type addressParams = {
  chainId: number;
  address: string;
};
export type CreateType = {
  addresses: addressParams[];
  walletId?: string;
};
export type WalletAddressItem = {
  chainId: number;
  address: string;
};
export type WalletAddressList = {
  data: WalletAddressItem[];
};
export type EcosystemType = {
  id: number;
  tokenSymbol: string;
  digits?: number;
  reserve?: string;
  logoHash: string;
  amount?: string;
  chainName: string;
  tokenAddress?: string;
  logoURI?: string;
  price?: string;
};

export interface AccountItem {
  id: string;
  index: number;
  selectId: string;
  keyId: string;
  mnemonic: string;
  name: string;
  account: string;
  password: string;
  privateKey: string;
  publicKey: string;
  isShow?: boolean;
  isLogin?: boolean;
  walletId: string;
  networkId?: number;
}
export type AccountList = AccountItem[];
export interface WalletItem {
  id: string;
  index: number;
  name: string;
  mnemonic: string;
  password: string;
  isShow: boolean;
  isLogin: boolean;
}
export interface AssetsAll {
  walletId: string;
  hideSmallValue?: boolean;
  hideZeroValue?: boolean;
  limit?: number;
}
export type WalletList = WalletItem[];
export type CoinType = {
  chainId?: number;
  network: string;
  symbol: string;
  label: string;
  decimals?: number;
  name?: string;
  segwitType?: string;
  enumValue?: number;
  wallet: any;
  segwitName?: string;
};
export type CoinTypeList = CoinType[];
export type ChainType = {
  isCheck?: boolean;
  isDisabled?: boolean;
  chainId: number | string;
  tokenId?: number;
  decimals: number;
  logoUrl: string;
  name: string;
  symbol: string;
  customTokens?: boolean;
  networkId?: number;
};
export type ChainTypeList = ChainType[];
export type WalletInfo = {
  chainId: number;
  coinType: string;
  name?: string;
  segwitType?: string;
  derivedPath: string;
  privateKey: string;
  publicKey?: string;
  address: string;
  segwitName?: string;
};
export type WalletType = {
  wallet?: any;
  privateKey: string;
  derivedPath: {
    hdPath: string;
    mnemonic: string;
  };
  address: string;
  publicKey: string;
};
export type WalletData = {
  wallet: any;
  privateKey: string;
  derivedPath: string;
  address: string;
  publicKey: string;
};

export type SegwitType = { label: string; value: string; enumValue: number; network?: string };
export type UidData = {
  uid: string;
  token: string;
  network_id: string;
  cryptoer: string;
  hasher: string;
};
export type TokenType = {
  token: string;
  time: number;
  expire?: number;
};
export type LoginParams = {
  data: {
    signature: string;
    pubkey: string;
    ecosystem: number;
  };
  token: string;
};
export type Addresses = {
  chainId: number;
  address: string;
};
export type SyncAddressesParams = {
  addresses: Addresses[];
  walletId: string;
};
export type LoginData = {
  token: string;
  ecosystem_id: string;
  key_id: string;
  account: string;
  notify_key: string;
  isnode: boolean;
  isowner: boolean;
  clb: boolean;
  timestamp: boolean;
};

export type LoginType = {
  name: string;
  password: string;
};
export type AccountType = {
  id: string;
  index: number;
  name: string;
  mnemonic: string;
  password: string;
};

export type HelperType = {
  text: string;
  boo: boolean;
};
export interface txType {
  [name: string]: {
    type: string;
    value: string | number | undefined;
  };
}
export interface hashType {
  [name: string]: string;
}
export interface IContractParam {
  type: string;
  value: object;
}
export interface IContractContext {
  id: number;
  schema: ISchema;
  ecosystem: number;
  networkId: number;
  Expedite?: string;
  digits?: number;
  fields: txType;
}

export interface UTXOContext {
  Amount: string;
  toAddress?: string;
  Comment?: string;
  ecosystem: number;
  networkId?: number;
  type?: string;
  digits?: number;
  Expedite?: string;
}
export interface UTXOParams {
  Amount: string;
  toAddress?: string;
  Comment?: string;
  ecosystem: number;
  type?: string;
  networkId?: number;
  Expedite?: string;
  digits?: number;
}
export interface transferParams {
  amount: string;
  ecosystem: number;
  type: string;
}
export type THashInput =
  | Int8Array
  | Int16Array
  | Int32Array
  | Uint8Array
  | Uint16Array
  | Uint32Array
  | Uint8ClampedArray
  | Float32Array
  | Float64Array
  | DataView
  | ArrayBuffer
  | Float64Array
  | null;
export interface headerType {
  Header: {
    ID: number;
    Time: number;
    EcosystemID: number;
    KeyID: Int64BE;
    NetworkID: number;
    PublicKey: ArrayBuffer;
  };
  UTXO?: {
    Value: string;
    ToID: Int64BE;
    Expedite?: string;
    Comment?: string;
  };
  TransferSelf?: {
    Value: string;
    Source: string;
    Target: string;
  };
  Lang: string;
  Expedite?: string;
}
export interface paramsType {
  Header: {
    ID: number;
    Time: number;
    EcosystemID: number;
    KeyID: number;
    NetworkID: number;
    PublicKey: ArrayBuffer;
  };
  Params: any;
  Expedite?: string;
  Lang: string;
}
export interface notificationsItem {
  role_id: string;
  count: number;
}
export interface EcoItem {
  ecosystem: string;
  name: string;
  digits: number;
  notifications: notificationsItem[];
}
export interface EcoList {
  result: string;
  key_id: string;
  ecosystems: EcoItem[];
}
export interface TokenBalanceDetail {
  address: string;
  amount: string;
  tokenId: number;
  chainId: string;
  name: string;
  symbol: string;
  tokenAddress: string;
  totalSupply: string;
  decimals: number;
  currencyAmount: string;
  chainName: string;
  proportion: string;
  logoUrl: string;
  tokenEcosystem: number;
}
export interface AssetsCommonAll {
  tokenAmount: string;
  tokenAmountOrigin: string;
  symbol: string;
  name: string;
  currencyAmount: string;
  logoUrl: string;
  multiId?: number;
  tokenBalanceDetail: TokenBalanceDetail[];
}
export type AssetsCommonAllList = AssetsCommonAll[];

export type AssetsParams = {
  walletId: string;
  chainIds: number[];
  tokenIds: number[];
  hideZeroValue: boolean;
  hideSmallValue: boolean;
};
export type AssetsItem = {
  address: string;
  amount: string;
  tokenId: number;
  chainId: number;
  name: string;
  symbol: string;
  tokenAddress: string;
  totalSupply: string;
  decimals: number;
  currencyAmount: string;
  logoUrl: string;
  chainName: string;
  multiId?: number;
  isSelect?: boolean;
};
export type AssetsList = AssetsItem[];
export type TokenInfo = {
  chainId: number;
  chainName: string;
  decimals: number;
  ecosystem: number;
  logoUrl: string;
  name: string;
  symbol: string;
  tokenAddress: string;
  tokenId: number;
};
export type TokenManageInfo = {
  isHide: boolean;
  isMulti: boolean;
  logoUrl: string;
  name: string;
  symbol: string;
  tokens: TokenInfo[];
  multiId: number;
};
export type TokenManageList = TokenManageInfo[];
export type TokenParams = {
  walletId: string;
  tokenId: number;
  multiId: number;
};
export type AddTokenParams = {
  chainId: number;
  tokenAddress: string;
  walletId: string;
};
export type TokenItem = {
  chainId: string;
  tokenId: string;
  decimals: string;
  logoUrl: string;
  name: string;
  symbol: string;
  tokenAddress: string;
  chainName: string;
};
export type AssetsDetailParams = {
  walletId: string;
  tokenId?: number;
  multiId?: number;
};
export type HistoryParams = {
  walletId: string;
  page: number;
  limit: number;
  tokenId?: number;
  multiId?: number;
};
export type HistoryItem = {
  timestamp: number;
  status: string;
  amount: string;
  txHash: string;
  chainId: number;
  chainName: string;
  direction: number;
  tokenId: number;
  tokenName: string;
  tokenSymbol: string;
  decimals: number;
  txType: string;
  scan: string;
  id: number;
};
export type HistoryList = {
  total: number;
  page: number;
  limit: number;
  list: HistoryItem[];
};
export type TotalParams = {
  walletId: string;
  chainIds?: number[];
  hideSmallValue?: boolean;
};
export type TotalData = {
  nftValue: string;
  tokenValue: string;
  total: string;
};
export type TxParams = {
  walletId: string;
  chainId: number;
  tokenId?: number;
  txData: string;
};
export type GasInfoParams = {
  chainId: number;
  from: string;
  to: string;
  data?: string;
  value?: string;
};
export type EstimatedGasFees = {
  fast: {
    maxFeePerGas: string;
    maxPriorityFeePerGas: string;
  };
  normal: {
    maxFeePerGas: string;
    maxPriorityFeePerGas: string;
  };
  slow: {
    maxFeePerGas: string;
    maxPriorityFeePerGas: string;
  };
  estimatedBaseFee: string;
  networkCongestion: number;
  latestPriorityFeeRange: string[];
  twelveHourPriorityFeeRange: string[];
  twelveHourBaseFeeRange: string[];
  price: number;
};
export type GasInfo = {
  gasLimit: number;
  maxFeePerGas: string;
  maxPriorityFeePerGas: string;
  symbol: string;
  nonce: number;
};
export type GasParams = {
  gasLimit: number;
  maxFeePerGas: string;
  maxPriorityFeePerGas: string;
  gasShow: {
    value: string;
    money: string;
  };
};
export type EthTxParams = {
  data: {
    to: string;
    value?: string;
    useValue?: boolean;
    nonce: number;
    contractAddress?: string;
    gasLimit: number;
    data?: string;
    chainId: number;
    // Typed-Transaction features
    // 0: without chainId
    // 1：with chainId；
    // 2：EIP-1559 transaction
    type: number;
    // EIP-2930; Type 1 & EIP-1559; Type 2
    //   accessList?: AccessListish;

    // EIP-1559; Type 2
    maxPriorityFeePerGas: string;
    maxFeePerGas: string;
  };
  privateKey: string;
};
export interface TransferType {
  Amount: string;
  Comment: string;
  Ecosystem: number;
  Expedite: string;
  digits: number;
  networkId: number;
  iName?: string;
  Recipient?: string;
}
export type TieldItem = {
  name: 'Amount' | 'Recipient' | 'iName' | 'Comment' | 'Ecosystem';
  type: string;
  optional: boolean;
};
export type TxContract = {
  id: number;
  state: number;
  tableid: string;
  walletid: string;
  tokenid: string;
  address: string;
  fields: TieldItem[];
  name: string;
  app_id: number;
  ecosystem: number;
  conditions: string;
};
export type GasRate = {
  fast: {
    fee: string;
  };
  slow: {
    fee: string;
  };
  price: number;
};
export type UnspentParams = {
  chainId: number;
  walletId: string;
  address: string;
};
export type UnspentItem = {
  address: string;
  block: {
    height: number;
    position: number;
  };
  txid: string;
  index: string;
  pkscript: string;
  value: string;
};
export type UnspentData = {
  list: UnspentItem[];
  balance: string;
};

export type NftParams = {
  walletId: string;
  chainIds?: number[];
  limit: number;
  page: number;
  search: string;
};
export type NftItem = {
  id: number;
  chainId: number;
  chainName: string;
  contract: string;
  ecosystem: number;
  price: number;
  value: string;
  symbol: string;
  identifier: string;
  collection: string;
  name: string;
  imageUrl: string;
  marketUrl: string;
  tokenStandard: string;
  description: string;
  owner: string;
  updatedAt: string;
};
export type NftList = {
  total: number;
  page: number;
  limit: number;
  list: NftItem[];
};
export type BlockInfo = {
  blockID: string;
  blockNumber: number;
};

export type TronInfo = {
  chainId: number;
  tronTxInfo: {
    rawDataHex: string;
    fromAddress: string;
    contractAddress?: string;
    contractParameter?: string;
  };
};
export type SolInfo = {
  chainId: number;
  solTxInfo: {
    fromAddress: string;
    toAddress: string;
    tokenAddress?: string;
  };
};
export type TronPrice = {
  feeUsed: number;
  price: number;
  tokenAddress: number;
};
export type SolFee = {
  recentBlockHash: number;
  rent: number;
  lastValidBlockHeight: number;
  prioritization: number;
  fee: number;
  isNewAccount: boolean;
};
export type AddressItem = {
  id: string;
  toAddress: string;
  time: string;
  chainName: string;
};
export type SolAccountInfo = {
  context: {
    slot: number;
  };
  value: {
    lamports: number;
    owner: string;
    data: string[];
    executable: boolean;
    rentEpoch: number;
  };
};
export type AddressList = AddressItem[];
export type TonAccountParams = {
  account: string;
  jettonAddress?: string;
  getInit?: boolean;
};
export type TonAccountType = {
  address: string;
  isInit: boolean;
};
export type TonParams = {
  chainId: number;
  tonTxInfo: {
    boc: string;
  };
};
export type TonFee = {
  gas_fee: string;
};
export type ExchangeParams = {
  chainId: number;
  tokenIn: string;
  tokenOut: string;
  amountIn: string;
};
export type TokenValue = {
  Address: string;
  Decimals: number;
  Name: string;
  Symbol: string;
};
export type TokenPair = {
  pair: {
    address: string;
    token0: TokenValue;
    token1: TokenValue;
  };
  zeroToOne: boolean;
};
export type RoutesItem = {
  amountIn: string;
  amountOut: string;
  exchangeName: string;
  routeAddress: string;
  route: {
    path: TokenPair[];
  };
};
export type TokenRoutes = RoutesItem[];
export type SwapVerify = {
  isDisabled: boolean;
  tipText: string;
  isAllowance?: boolean;
};
export type AllowanceParams = {
  chainId: number;
  walletId: string;
  tokenId: number;
  spender: string;
  amount: string;
};
export type AllowanceData = {
  allowanceAmount: number;
  isSatisfied: boolean;
  allowanceData: string;
};
export type TokensInfo = {
  decimals: string;
  tokenContractAddress: string;
  tokenLogoUrl: string;
  tokenName: string;
  tokenSymbol: string;
  isSelect?: boolean;
};

export type AllToken = TokensInfo[];
export type ChainInfo = {
  chainId: string | number;
  chainName: string;
  dexTokenApproveAddress: string;
  logoUrl: string;
};
export type AllChain = ChainInfo[];
export type TokenSwap = {
  decimal: string;
  isHoneyPot: boolean;
  taxRate: string;
  tokenContractAddress: string;
  tokenSymbol: string;
  tokenUnitPrice: string;
};
export type CompareList = {
  amountOut: string;
  dexLogo: string;
  dexName: string;
  tradeFee: string;
};
export type DexItem = {
  dexName: string;
  percent: string;
};
export type SubRouterItem = {
  dexProtocol: DexItem[];
  fromToken: TokenSwap;
  toToken: TokenSwap;
};
export type DexRouterItem = {
  router: string;
  routerPercent: string;
  subRouterList: SubRouterItem[];
};
export type SwapOksItem = {
  autoSlippage: {
    slippage: string;
  };
  routerResult: {
    chainId: string;
    dexRouterList: DexRouterItem[];
    estimateGasFee: string;
    fromToken: TokenSwap;
    fromTokenAmount: string;
    priceImpactPercentage: string;
    quoteCompareList: CompareList[];
    toToken: TokenSwap;
    toTokenAmount: string;
    tradeFee: string;
  };
  tx: {
    data: string;
    from: string;
    gas: string;
    gasPrice: string;
    maxPriorityFeePerGas: string;
    minReceiveAmount: string;
    signatureData: string[];
    to: string;
    value: string;
  };
};
export type TxData = {
  data: string;
  from: string;
  gas: string;
  gasPrice: string;
  maxPriorityFeePerGas?: string;
  minReceiveAmount?: string;
  signatureData?: string[];
  slippage?: string;
  to: string;
  value: string;
};
export type SwapOksList = SwapOksItem[];
export type protocol = {
  name: string;
  part: number;
  fromTokenAddress: string;
  toTokenAddress: string;
};
export type SwapOneinch = {
  dstAmount: string;
  tx: {
    from: string;
    to: string;
    data: string;
    value: string;
    gas: string;
    gasPrice: string;
  };
  srcToken: {
    address: string;
    symbol: string;
    name: string;
    decimals: number;
    eip2612: boolean;
    isFoT: boolean;
    logoURI: string;
    tags: string[];
  };
  dstToken: {
    address: string;
    symbol: string;
    name: string;
    decimals: number;
    eip2612: boolean;
    isFoT: boolean;
    logoURI: string;
    tags: string[];
  };
  protocols: protocol[][];
};

export type DexType = 0 | 1 | 2;
export type ChainIetm = {
  name: string;
  logoUrl: string;
  shortName: string;
  chainIndex: string;
};
export type ChainList = ChainIetm[];

export type OkxApproveItem = {
  data: string;
  dexContractAddress: string;
  gasLimit: string;
  gasPrice: string;
};
export type OkxApproveData = OkxApproveItem[];
export type OneinchApprove = {
  data: string;
  gasPrice: string;
  to: string;
  value: string;
};
export type ApproveParams = {
  chainId: number | string;
  tokenAddress: string;
  amountIn: string;
};
export type ApproveData = {
  data: string;
  contractAddress: string;
};
export type SideType = {
  label: string;
  value: string;
  isSelect: boolean;
};

export type ChainsItem = {
  chain: string;
  chainId: number;
  logoUrl: string;
};
export type DappTypeItem = {
  id: number;
  type: string;
  name: string;
  link: string;
  social: {
    linkedIn: string;
    telegram: string;
    twitter: string;
  };
  chains: ChainsItem[];
  logoUrl: string;
  top: boolean;
  sort: number;
  introduction: string;
};
export type DappTopList = DappTypeItem[];
export type DappTypeParams = {
  page: number;
  limit: number;
  type: string;
};
export type DappTypeList = DappTypeItem[];
export type TypeItem = {
  name: string;
  introduction: string;
  logoUrl: string;
  isSelect: boolean;
};
export type TypeList = TypeItem[];
export type AssetDistributed = {
  chainId: number;
  chainName: string;
  currencyAmount: string;
  proportion: string;
};

export type AssetDistributedList = AssetDistributed[];
export type ApprovalTotal = {
  count: number;
  chain: number;
};
