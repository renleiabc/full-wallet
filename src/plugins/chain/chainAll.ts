import { CoinTypeList, SegwitType } from '@/dataType';
import { AptosWallet } from '@okxweb3/coin-aptos';
import { BchWallet, BsvWallet, BtcWallet, DogeWallet, LtcWallet, TBtcWallet, UsdtWallet } from '@okxweb3/coin-bitcoin';
import * as Btc from '@okxweb3/coin-bitcoin/dist/bitcoinjs-lib';
import {
  AtomWallet,
  AxelarWallet,
  CronosWallet,
  EvmosWallet,
  IrisWallet,
  JunoWallet,
  KavaWallet,
  KujiraWallet,
  OsmoWallet,
  SecretWallet,
  SeiWallet,
  StargazeWallet,
  TerraWallet
} from '@okxweb3/coin-cosmos';
import { EosWallet } from '@okxweb3/coin-eos';
import { EthWallet } from '@okxweb3/coin-ethereum';
import { SolWallet } from '@okxweb3/coin-solana';
import { StxWallet } from '@okxweb3/coin-stacks';
import { StarknetWallet } from '@okxweb3/coin-starknet';
import { SuiWallet } from '@okxweb3/coin-sui';
import { TonWallet } from '@okxweb3/coin-ton';
import { TrxWallet } from '@okxweb3/coin-tron';
import { ZkspaceWallet, ZksyncWallet } from '@okxweb3/coin-zkspace';
import util from '../util';
export const segwitTypeOptions: SegwitType[] = [
  { label: 'Legacy', value: 'legacy', enumValue: 0, network: 'BTC' },
  // { label: 'segwit_nested', value: 'segwit_nested', enumValue: 1, network: 'BTC' },
  { label: 'Nested Segwit', value: 'segwit_nested', enumValue: 1, network: 'BTC' },
  { label: 'Native Segwit', value: 'segwit_native', enumValue: 2, network: 'BTC' },
  { label: 'Taproot', value: 'segwit_taproot', enumValue: 3, network: 'BTC' }
];
export class WalletStore {
  coinTypeMapping = [] as CoinTypeList;
  isInit = false;
  btcWallet!: BtcWallet;
  bchWallet!: BchWallet;
  bsvWallet: BsvWallet | undefined;
  usdtWallet!: UsdtWallet;
  atomWallet!: AtomWallet;
  axelarWallet!: AxelarWallet;
  cronosWallet!: CronosWallet;
  evmosWallet!: EvmosWallet;
  zkSyncWallet!: ZkspaceWallet;
  trxWallet!: TrxWallet;
  suiWallet!: SuiWallet;
  starknetWallet!: StarknetWallet;
  solWallet!: SolWallet;
  stargazeWallet!: StargazeWallet;
  secretWallet!: SecretWallet;
  kujiraWallet!: KujiraWallet;
  kavaWallet!: KavaWallet;
  junoWallet!: JunoWallet;
  irisWallet!: IrisWallet;
  ethWallet!: EthWallet;
  dogeWallet!: DogeWallet;
  stxWallet!: StxWallet;
  osmoWallet!: OsmoWallet;
  aptosWallet!: AptosWallet;
  eosWallet!: EosWallet;
  terraWallet!: TerraWallet;
  ltcWallet!: LtcWallet;
  tBtcWallet!: TBtcWallet;
  tonWallet!: TonWallet;
  constructor() {}
  initialize() {
    // BTC network wallets, need to reference what wallets @okxweb3/coin-bitcoin provide, methods provided per different wallets are different too
    this.btcWallet = new BtcWallet();
    if (import.meta.env.MODE !== 'production') {
      this.btcWallet.network = () => {
        return Btc.networks.testnet;
      };
    }
    this.coinTypeMapping.push({
      name: 'Bitcoin',
      decimals: 6,
      network: 'BTC',
      symbol: 'BTC',
      label: 'BTC',
      wallet: this.btcWallet
    });
    this.bchWallet = new BchWallet();
    if (import.meta.env.MODE !== 'production') {
      this.bchWallet.network = () => {
        return Btc.networks.testnet;
      };
    }
    this.coinTypeMapping.push({
      name: 'Bitcoin Cash',
      network: 'BTC',
      symbol: 'BCH',
      label: 'BCH',
      decimals: 8,
      wallet: this.bchWallet
    });
    this.bsvWallet = new BsvWallet();
    this.coinTypeMapping.push({
      network: 'BTC',
      symbol: 'BSV',
      label: 'BSV',
      wallet: this.bsvWallet
    });
    this.ltcWallet = new LtcWallet();
    this.coinTypeMapping.push({
      network: 'BTC',
      symbol: 'LTC',
      label: 'LTC',
      wallet: this.ltcWallet
    });
    this.dogeWallet = new DogeWallet();
    this.coinTypeMapping.push({
      network: 'BTC',
      symbol: 'DOGE',
      label: 'Doge',
      wallet: this.dogeWallet
    });
    this.tBtcWallet = new TBtcWallet();
    this.coinTypeMapping.push({
      network: 'BTC',
      symbol: 'TBTC',
      label: 'TBTC',
      wallet: this.tBtcWallet
    });
    this.usdtWallet = new UsdtWallet();
    this.coinTypeMapping.push({
      network: 'BTC',
      symbol: 'OMNI-USDT',
      label: 'Omni USDT',
      wallet: this.usdtWallet
    });
    this.tonWallet = new TonWallet();
    this.coinTypeMapping.push({
      name: 'Toncoin',
      network: 'TON',
      symbol: 'TON',
      label: 'TON',
      wallet: this.tonWallet
    });
    // ETH network wallets, basically all methods provided per symbol are the same
    this.ethWallet = new EthWallet();
    this.coinTypeMapping.push({
      name: 'Ethereum',
      network: 'ETH',
      symbol: 'ETH',
      label: 'ETH',
      decimals: 18,
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      name: 'Arbitrum One',
      decimals: 18,
      network: 'ETH',
      symbol: 'ARB_ETH',
      label: 'Arbitrum One',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'NOVA',
      label: 'Arbitrum Nova',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      name: 'Avalanche',
      network: 'ETH',
      decimals: 18,
      symbol: 'AVAX',
      label: 'Avalance C',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'BOBA',
      label: 'Boba',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      name: 'BNB Smart Chain',
      decimals: 18,
      network: 'ETH',
      symbol: 'BNB',
      label: 'BNB Chain',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'CORE',
      label: 'Core',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'CRO (ERC20)',
      label: 'Cronos (EVM)',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'CELO',
      label: 'Celo',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'CFX',
      label: 'Conflux (EVM)',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'ACE',
      label: 'Endurance',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'ETHW',
      label: 'Ethereum PoW',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'ETHF',
      label: 'Ethereum Fair',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'FIL (ERC20)',
      label: 'Filecoin (EVM)',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'FTM',
      label: 'Fantom',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'FLR',
      label: 'Flare',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'GNO',
      label: 'Gnosis',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'GETH',
      label: 'Goerli',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'HAQQ',
      label: 'HAQQ Network',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'KLAY',
      label: 'Klaytn',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'KCS',
      label: 'KCC',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'KAVA (ERC20)',
      label: 'Kava (EVM)',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'TBA',
      label: 'Linea',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'METIS',
      label: 'Metis',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'GLMR',
      label: 'Moonebeam',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'MOVR',
      label: 'Moonriver',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'MNT',
      label: 'Mantle',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'OMN',
      label: 'Omega Network',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'OKT',
      label: 'OKTC',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      name: 'Optimism',
      network: 'ETH',
      symbol: 'OP_ETH',
      decimals: 18,
      label: 'Optimism',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'OPBNB',
      label: 'opBNB',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      name: 'Polygon',
      network: 'ETH',
      symbol: 'MATIC',
      label: 'Polygon',
      decimals: 18,
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'MATIC (zkEVM)',
      label: 'Polygon zkEVM',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'PULSE',
      label: 'Pulse Chain',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'SEPOLIA',
      label: 'Sepolia',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'ZKSYNC-ERA',
      label: 'zkSync Era',
      wallet: this.ethWallet
    });
    this.coinTypeMapping.push({
      network: 'ETH',
      symbol: 'ZETA',
      label: 'Zeta Chain',
      wallet: this.ethWallet
    });

    // COSMOS network wallets, need to reference what wallets @okxweb3/coin-cosmos provide, methods provided per different wallets are different too
    this.atomWallet = new AtomWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'ATOM',
      label: 'Atom',
      wallet: this.atomWallet
    });
    this.axelarWallet = new AxelarWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'AXL',
      label: 'Axelar',
      wallet: this.axelarWallet
    });
    this.cronosWallet = new CronosWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'CRO',
      label: 'Cronos',
      wallet: this.cronosWallet
    });
    this.osmoWallet = new OsmoWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'OSMO',
      label: 'Osmosis',
      wallet: this.osmoWallet
    });
    this.evmosWallet = new EvmosWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'EVMOS',
      label: 'Evmos',
      wallet: this.evmosWallet
    });
    this.irisWallet = new IrisWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'IRIS',
      label: 'Iris',
      wallet: this.irisWallet
    });
    this.junoWallet = new JunoWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'JUNO',
      label: 'Juno',
      wallet: this.junoWallet
    });
    this.kavaWallet = new KavaWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'KAVA',
      label: 'Kava',
      wallet: this.kavaWallet
    });
    this.kujiraWallet = new KujiraWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'KUJI',
      label: 'Kujira',
      wallet: this.kujiraWallet
    });
    this.secretWallet = new SecretWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'SCRT',
      label: 'Secret',
      wallet: this.secretWallet
    });
    this.suiWallet = new SeiWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'SEI',
      label: 'Sei',
      wallet: this.suiWallet
    });
    this.stargazeWallet = new StargazeWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'STARS',
      label: 'Stargaze',
      wallet: this.stargazeWallet
    });
    this.terraWallet = new TerraWallet();
    this.coinTypeMapping.push({
      network: 'COSMOS',
      symbol: 'LUNA',
      label: 'Terra',
      wallet: this.terraWallet
    });

    // wallets other than BTC, ETH & COSMOS networks
    this.aptosWallet = new AptosWallet();
    this.coinTypeMapping.push({
      network: 'APTOS',
      symbol: 'APTOS',
      label: 'Aptos',
      wallet: this.aptosWallet
    });

    this.eosWallet = new EosWallet();
    this.coinTypeMapping.push({
      network: 'EOS',
      symbol: 'EOS',
      label: 'EOS',
      wallet: this.eosWallet
    });

    this.solWallet = new SolWallet();
    this.coinTypeMapping.push({
      network: 'SOL',
      symbol: 'SOL',
      name: 'Solana',
      label: 'Solana',
      wallet: this.solWallet
    });

    this.stxWallet = new StxWallet();
    this.coinTypeMapping.push({
      network: 'STX',
      symbol: 'STX',
      label: 'Stacks',
      wallet: this.stxWallet
    });

    this.starknetWallet = new StarknetWallet();
    this.coinTypeMapping.push({
      network: 'STARK',
      symbol: 'STARK',
      label: 'Starknet',
      wallet: this.starknetWallet
    });

    this.suiWallet = new SuiWallet();
    this.coinTypeMapping.push({
      network: 'SUI',
      symbol: 'SUI',
      label: 'SUI',
      wallet: this.suiWallet
    });

    this.trxWallet = new TrxWallet();
    this.coinTypeMapping.push({
      name: 'TRON',
      decimals: 18,
      network: 'TRX',
      symbol: 'TRON',
      label: 'TRX',
      wallet: this.trxWallet
    });

    this.zkSyncWallet = new ZkspaceWallet();
    this.coinTypeMapping.push({
      network: 'ZKSPACE',
      symbol: 'ZKSPACE',
      label: 'zkSpace',
      wallet: this.zkSyncWallet
    });

    this.zkSyncWallet = new ZksyncWallet();
    this.coinTypeMapping.push({
      network: 'ZKSYNC',
      symbol: 'ZKSYNC',
      label: 'zkSync',
      wallet: this.zkSyncWallet
    });
    this.isInit = true;
  }
  getWallet(name: string) {
    console.log('🚀 ~ file: chainAll.ts:550 ~ WalletStore ~ getWallet ~ name:', name);
    const data = this.coinTypeMapping.find((data) => {
      if (data.name) {
        return util.clearEmpty(data.name) === name.toLocaleLowerCase();
      }
    });
    console.log('🚀 ~ file: chainAll.ts:554 ~ WalletStore ~ getWallet ~ data:', data);
    if (data) {
      return data;
    } else {
      return null;
    }
  }
  dispose() {
    this.coinTypeMapping = [];
    this.isInit = false;
  }
}
