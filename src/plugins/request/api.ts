import {
  AddTokenParams,
  AllowanceData,
  AllowanceParams,
  ApprovalTotal,
  AssetDistributedList,
  AssetsAll,
  AssetsCommonAll,
  AssetsCommonAllList,
  AssetsDetailParams,
  AssetsList,
  AssetsParams,
  BlockInfo,
  ChainList,
  ChainTypeList,
  CreateType,
  DappTopList,
  DappTypeList,
  EstimatedGasFees,
  ExchangeParams,
  GasInfo,
  GasInfoParams,
  GasRate,
  HistoryList,
  HistoryParams,
  LoginData,
  LoginParams,
  NftList,
  NftParams,
  OkxApproveData,
  OneinchApprove,
  responseData,
  SolAccountInfo,
  SolFee,
  SolInfo,
  SwapOksList,
  SwapOneinch,
  SyncAddressesParams,
  TokenInfo,
  TokenItem,
  TokenManageList,
  TokenParams,
  TokenRoutes,
  TonAccountParams,
  TonAccountType,
  TonFee,
  TonParams,
  TotalData,
  TotalParams,
  TronInfo,
  TronPrice,
  TxContract,
  TxParams,
  TypeList,
  UidData,
  UnspentData,
  UnspentParams,
  WalletAddressList
} from '@/dataType';
import iswap from './iswap';
import uid from './uid';

export const handleGetuid = async () => {
  const res = (await uid.get('/getuid')) as unknown as UidData;
  if (res.token) {
    const data = res;
    return data;
  } else {
    return null;
  }
};
export const handlePostLogin = async (params: LoginParams) => {
  const res = (await uid.post('/login', params)) as unknown as LoginData;
  if (res.token) {
    const data = res;
    return data;
  } else {
    return null;
  }
};
export const handleAllChains = async (url: string) => {
  try {
    const res = (await iswap.get(url)) as unknown as responseData<ChainTypeList>;
    if (res.code === 0) {
      const data = res.data;
      return data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};
export const handleSyncAddresses = async (params: SyncAddressesParams) => {
  const res = (await iswap.post('/wallet/sync_addresses', params)) as unknown as responseData<string>;
  return res;
};
export const handleWalletCreate = async (params: CreateType) => {
  const res = (await iswap.post('/wallet/create', params)) as unknown as responseData<string>;
  return res;
};
export const handleCheckWallet = async ({ walletId }: { walletId: string }) => {
  try {
    const res = (await iswap.get('/wallet/get_addresses', { walletId })) as unknown as responseData<WalletAddressList>;
    if (res.code === 0) {
      const data = res.data;
      return data;
    } else {
      return null;
    }
  } catch (error) {
    return null;
  }
};
export const handleAssetCommonAll = async (params: AssetsAll) => {
  const res = (await iswap.post('/asset/common/all', params)) as unknown as responseData<AssetsCommonAllList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};

export const handleAssetDistribution = async ({ walletId }: { walletId: string }) => {
  const res = (await iswap.post('/dashboard/asset_distribution', {
    walletId
  })) as unknown as responseData<AssetDistributedList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleSecurityApprovalTotal = async ({ walletId }: { walletId: string }) => {
  const res = (await iswap.get('/security/approval_total', {
    walletId
  })) as unknown as responseData<ApprovalTotal>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleAssets = async (params: AssetsParams) => {
  const res = (await iswap.post('/asset/get_assets', params)) as unknown as responseData<AssetsList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleTokenManageList = async ({ walletId }: { walletId: string }) => {
  const res = (await iswap.post('/token/manage_list', { walletId })) as unknown as responseData<TokenManageList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleWalletHideToken = async (params: TokenParams) => {
  const res = (await iswap.post('/wallet/hide_token', params)) as unknown as responseData<TokenInfo>;
  if (res) {
    return res;
  } else {
    return null;
  }
};
export const handleWalletShowToken = async (params: TokenParams) => {
  const res = (await iswap.post('/wallet/show_token', params)) as unknown as responseData<null>;
  if (res) {
    return res;
  } else {
    return null;
  }
};
export const handleWalletAddToken = async (params: AddTokenParams) => {
  const res = (await iswap.post('/wallet/add_token', params)) as unknown as responseData<TokenItem>;
  if (res) {
    return res;
  } else {
    return null;
  }
};
export const handleAssetTotal = async (params: TotalParams) => {
  const res = (await iswap.post('/asset/total', params)) as unknown as responseData<TotalData>;
  if (res.code === 0) {
    return res.data;
  } else {
    return null;
  }
};
export const handleAssetsDetails = async (params: AssetsDetailParams) => {
  const res = (await iswap.post('/asset/detail', params)) as unknown as responseData<AssetsCommonAll>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleTokenHistory = async (params: HistoryParams) => {
  const res = (await iswap.post('/token/history', params)) as unknown as responseData<HistoryList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleTxSend = async (params: TxParams) => {
  const res = (await iswap.post('/tx/send', params)) as unknown as responseData<string>;
  return res;
};
export const handleEstimatedGasFees = async (chainId: number) => {
  const res = (await iswap.post(`/tx/estimated_gas_fees`, { chainId })) as unknown as responseData<EstimatedGasFees>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGasInfo = async (params: GasInfoParams) => {
  const res = (await iswap.post(`/tx/gas_info`, params)) as unknown as responseData<GasInfo>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleContractInfo = async (contractName: string) => {
  const res = (await iswap.get(`/tx/contract/${contractName}`)) as unknown as responseData<TxContract>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleBitcoinGasFees = async (chainId: number) => {
  const res = (await iswap.post(`/tx/estimated_gas_fees`, { chainId })) as unknown as responseData<GasRate>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleTxUnspent = async (params: UnspentParams) => {
  const res = (await iswap.post(`/tx/unspent`, params)) as unknown as responseData<UnspentData>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleNftList = async (params: NftParams) => {
  const res = (await iswap.post(`/asset/nft_list`, params)) as unknown as responseData<NftList>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetBlock = async (chainId: number) => {
  const res = (await iswap.get(`/tx/get_block/${chainId}`)) as unknown as responseData<BlockInfo>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetEstimatedGasFees = async (params: TronInfo) => {
  const res = (await iswap.post(`/tx/estimated_gas_fees`, params)) as unknown as responseData<TronPrice>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetSolanaGasFees = async (params: SolInfo) => {
  const res = (await iswap.post(`/tx/estimated_gas_fees`, params)) as unknown as responseData<SolFee>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetSolAccountInfo = async (tokenAddress: string) => {
  const res = (await iswap.get(`/tx/sol_account_info/${tokenAddress}`)) as unknown as responseData<SolAccountInfo>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetTonSeqno = async (address: string) => {
  const res = (await iswap.get(`/tx/ton_seqno/${address}`)) as unknown as responseData<number>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleTonAccount = async (params: TonAccountParams) => {
  const res = (await iswap.get(`/tx/ton_account`, params)) as unknown as responseData<TonAccountType>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleGetTonGasFees = async (params: TonParams) => {
  const res = (await iswap.post(`/tx/estimated_gas_fees`, params)) as unknown as responseData<TonFee>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleExchangeGetRoutes = async (params: ExchangeParams) => {
  const res = (await iswap.post(`/exchange/get_routes`, params)) as unknown as responseData<TokenRoutes>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleCheckAllowance = async (params: AllowanceParams) => {
  const res = (await iswap.post(`/tx/check_allowance`, params)) as unknown as responseData<AllowanceData>;
  if (res.code === 0) {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleOksWalletSupportChain1 = async () => {
  const res = (await iswap.post('/okx/request', {
    reqPath: `/api/v5/wallet/chain/supported-chains'`,
    method: 'GET'
  })) as unknown as responseData<ChainList>;
  console.log('🚀 ~ file: api.ts:327 ~ handleOksWalletSupportChain ~ res:', res);
  if (String(res.code) === '0') {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleOksWalletSupportChain = async () => {
  const obj = {
    chains: String(137),
    address: '0x752c7E9f48215145cE0dFB86F3d44E78d052a76C',
    filter: String(1)
  };
  const res = (await iswap.post('/okx/request', {
    reqPath: `/api/v5/wallet/asset/all-token-balances-by-address?${new URLSearchParams(obj).toString()}`,
    method: 'GET'
  })) as unknown as responseData<ChainList>;
  console.log('🚀 ~ file: api.ts:327 ~ handleOksWalletSupportChain ~ res:', res);
  if (String(res.code) === '0') {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleOksDexSwap = async (url: string, params: any) => {
  const res = (await iswap.post('/okx/request', {
    reqPath: `/api/v5/dex/aggregator${url}?${new URLSearchParams(params).toString()}`,
    method: 'GET'
  })) as unknown as responseData<SwapOksList>;
  if (String(res.code) === '0') {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleOksDexApprove = async (url: string, params: any) => {
  const res = (await iswap.post('/okx/request', {
    reqPath: `/api/v5/dex/aggregator${url}?${new URLSearchParams(params).toString()}`,
    method: 'GET'
  })) as unknown as responseData<OkxApproveData>;
  if (String(res.code) === '0') {
    const data = res.data;
    return data;
  } else {
    return null;
  }
};
export const handleOneinchSwap = async (url: string, params: any) => {
  const res = (await iswap.post('/oneInch/request', {
    reqPath: `https://api.1inch.dev/swap/v6.0/${url}?${new URLSearchParams(params).toString()}`,
    method: 'GET'
  })) as unknown as responseData<SwapOneinch>;
  if (res) {
    return res as unknown as SwapOneinch;
  } else {
    return null;
  }
};
export const handleOneinchApprove = async (url: string, params: any) => {
  const res = (await iswap.post('/oneInch/request', {
    reqPath: `https://api.1inch.dev/swap/v6.0/${url}?${new URLSearchParams(params).toString()}`,
    method: 'GET'
  })) as unknown as responseData<OneinchApprove>;
  if (res) {
    return res as unknown as OneinchApprove;
  } else {
    return null;
  }
};
export const handleTypeList = async () => {
  const res = (await iswap.get('/dapp/type_list')) as unknown as responseData<TypeList>;
  if (res.code === 0) {
    return res.data;
  } else {
    return null;
  }
};
export const handleDappTop = async () => {
  const res = (await iswap.get('/dapp/top')) as unknown as responseData<DappTopList>;
  if (res.code === 0) {
    return res.data;
  } else {
    return null;
  }
};

export const handleDappFind = async ({ type }: { type: string }) => {
  const res = (await iswap.get('/dapp/find', { type })) as unknown as responseData<DappTypeList>;
  if (res.code === 0) {
    return res.data;
  } else {
    return null;
  }
};
