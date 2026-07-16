import * as Btc from 'bitcoinjs-lib';
import { ECPairFactory, ECPairAPI } from 'ecpair';
import { Buffer } from 'buffer-browser';
import BIP32Factory, { BIP32Interface } from 'bip32';
import * as ecc from 'tiny-secp256k1-browserify/lib';
import * as bip39 from '@scure/bip39';
import { env } from '@/dataType';

const bip32 = BIP32Factory(ecc);
const ECPair: ECPairAPI = ECPairFactory(ecc);
const coinType = 0;
const purpose = 44;
export default {
  network() {
    const currentEnv = import.meta.env.MODE as env;
    let networks = Btc.networks.bitcoin;
    switch (currentEnv) {
      case 'production':
        networks = Btc.networks.bitcoin;
        break;
      case 'development' || 'test':
        networks = Btc.networks.testnet;
        break;
      /*  case 'test':
        networks = Btc.networks.regtest;
        break; */
      default:
        networks = Btc.networks.bitcoin;
        break;
    }
    return networks;
  },
  root(words: string) {
    const network: Btc.networks.Network = this.network();
    const seedUint8Aarray = bip39.mnemonicToSeedSync(words);
    const arrBuffer = Buffer.from(seedUint8Aarray) as any;
    const root = bip32.fromSeed(arrBuffer, network);
    return root;
  },
  path(num = 0) {
    return `m/${purpose}'/${coinType}'/0'/0/${num}`;
  },
  getBip44Address(words: string, num = 0) {
    const network: Btc.networks.Network = this.network();
    const path = this.path(num);
    const child: BIP32Interface = this.root(words).derivePath(path);
    const keyhash = Btc.crypto.hash160(child.publicKey);
    console.log('🚀 ~ file: GenerateData.tsx:23 ~ getAddress ~ keyhash:', keyhash);
    return Btc.payments.p2pkh({ pubkey: child.publicKey, network }).address; // p2pkh = 44
  },
  getPrivateKey(words: string, num = 0) {
    const network: Btc.networks.Network = this.network();
    const path = this.path(num);
    const child: BIP32Interface = this.root(words).derivePath(path);
    const privateKey = ECPair.fromPrivateKey(child.privateKey!, { network });
    return privateKey.toWIF();
  },
  getPublicKey(words: string, num = 0) {
    const network: Btc.networks.Network = this.network();
    const path = this.path(num);
    const child: BIP32Interface = this.root(words).derivePath(path);
    const publicKey = ECPair.fromPublicKey(child.publicKey!, { network });
    return publicKey.publicKey.toString('hex');
  },
  hdNode(words: string, num = 0) {
    const network: Btc.networks.Network = this.network();
    const path = this.path(num);
    const child: BIP32Interface = this.root(words).derivePath(path);
    const privateKey = ECPair.fromPrivateKey(child.privateKey!, { network });
    const publicKey = ECPair.fromPublicKey(child.publicKey!, { network });
    const keyhash = Btc.crypto.hash160(child.publicKey);
    console.log('🚀 ~ file: GenerateData.tsx:23 ~ getAddress ~ keyhash:', keyhash);
    const address = Btc.payments.p2pkh({ pubkey: child.publicKey, network }).address;
    return { privateKey: privateKey.toWIF(), publicKey: publicKey.publicKey.toString('hex'), address };
  }
};
