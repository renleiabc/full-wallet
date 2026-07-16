import { ChainType, ChainTypeList, CoinType, CoinTypeList } from '@/dataType';
import * as ton from '@okxweb3/coin-ton';
import { Address, Networks, PrivateKey } from 'bitcore-lib-cash';
import { WalletStore, segwitTypeOptions } from './chainAll';
console.log('🚀 ~ file: wallet.ts:5 ~ ton:', ton);
const walletStore = new WalletStore();
walletStore.initialize();
export const handleGenerateChain = (data: ChainTypeList) => {
  console.log('🚀 ~ file: wallet.ts:7 ~ handleGenerateChain ~ data:', data);
  const arr = walletStore.coinTypeMapping.filter(
    (item: CoinType) => item.name && data.some((ele: ChainType) => ele.name === item.name)
  );
  const arrAll = arr.map((item: CoinType) => {
    const obj = data.find((ele: ChainType) => item.name === ele.name)!;
    if (obj) {
      item.chainId = Number(obj.chainId);
    }
    return item;
  });
  const arrETC = arrAll.filter((item: CoinType) => item.network === 'BTC' && item.name === 'Bitcoin');
  const arrNoETC = arrAll.filter((item: CoinType) => item.name !== 'Bitcoin');
  const arrAdd: CoinType[] = [];
  for (let index = 0; index < arrETC.length; index++) {
    const item = arrETC[index];
    for (let j = 0; j < segwitTypeOptions.length; j++) {
      const ele = segwitTypeOptions[j];
      if (item.label !== 'LTC') {
        const obj = Object.assign({}, item, { enumValue: ele.enumValue, segwitType: ele.value, segwitName: ele.label });
        arrAdd.push(obj);
      } else {
        if (ele.enumValue !== 4) {
          const obj = Object.assign({}, item, {
            enumValue: ele.enumValue,
            segwitType: ele.value,
            segwitName: ele.label
          });
          arrAdd.push(obj);
        }
      }
    }
  }
  const arrChain = [...arrAdd, ...arrNoETC];
  console.log('🚀 ~ file: wallet.ts:42 ~ handleGenerateChain ~ arrChain:', arrChain);
  return arrChain;
};
export const handleBitcoinPath = (addressType: string, mnemonic: string, index = 0) => {
  console.log('🚀 ~ file: wallet.ts:45 ~ handleBitcoinPath ~ addressType:', addressType);
  const coinType = import.meta.env.MODE === 'production' ? 0 : 1;
  let hdPath = `m/44'/${coinType}'/0'/0/${index}`;
  switch (addressType) {
    case 'legacy':
      hdPath = `m/44'/${coinType}'/0'/0/${index}`;
      break;
    case 'segwit_native':
      hdPath = `m/84'/${coinType}'/0'/0/${index}`;
      break;
    case 'segwit_nested':
      hdPath = `m/49'/${coinType}'/0'/0/${index}`;
      break;
    case 'segwit_taproot':
      hdPath = `m/86'/${coinType}'/0'/0/${index}`;
      break;
    default:
      hdPath = `m/44'/${coinType}'/0'/0/${index}`;
      break;
  }
  return {
    mnemonic,
    hdPath
  };
};
export interface AddressType {
  addressType?: string;
  privateKey: string;
}
export const handleGenerate = async (item: CoinType, index: number, mnemonic: string) => {
  console.log('🚀 ~ file: wallet.ts:71 ~ handleGenerate ~ item:', item);
  const derivePathParams = { index };
  const isProd = import.meta.env.MODE === 'production';
  if (item.network === 'BTC' && item.segwitType) {
    const hdPath = handleBitcoinPath(item.segwitType!, mnemonic, index);
    console.log('🚀 ~ file: wallet.ts:79 ~ handleGenerate ~ hdPath:', hdPath);
    const privateKey = await item.wallet.getDerivedPrivateKey(hdPath);
    console.log('🚀 ~ file: wallet.ts:78 ~ handleGenerate ~ privateKey:', privateKey);
    const addressType: AddressType = {
      privateKey: privateKey
    };
    if (item.segwitType !== 'legacy') {
      addressType.addressType = item.segwitType;
    }
    const info = await item.wallet.getNewAddress(addressType);
    return { wallet: item.wallet, privateKey, derivedPath: hdPath, address: info.address, publicKey: info.publicKey };
  } else if (item.name === 'Bitcoin Cash') {
    console.log(item.wallet.network());
    const derivedPath = await item.wallet.getDerivedPath(derivePathParams);
    console.log('🚀 ~ file: wallet.ts:93 ~ handleGenerate ~ derivedPath:', derivedPath);
    const privateKey = await item.wallet.getDerivedPrivateKey({
      mnemonic: mnemonic,
      hdPath: derivedPath
    });
    const network = isProd ? Networks.mainnet : Networks.testnet;
    console.log('🚀 ~ file: wallet.ts:56 ~ handleGenerate ~ privateKey:', privateKey);
    const privateKeyTestnet = new PrivateKey(privateKey, network);
    console.log('🚀 ~ file: wallet.ts:78 ~ handleAddress ~ privateKeyTestnet:', privateKeyTestnet);
    const publicKeyTestnet = privateKeyTestnet.toPublicKey();
    console.log('🚀 ~ file: wallet.ts:83 ~ handleAddress ~ publicKeyTestnet:', publicKeyTestnet.toString());
    const addressTestnet = new Address(publicKeyTestnet, network);
    const arrAddress = addressTestnet.toString().split(':');
    const address = arrAddress[1];
    return { wallet: item.wallet, privateKey, derivedPath, address, publicKey: publicKeyTestnet.toString() };
  } else {
    const derivedPath = await item.wallet.getDerivedPath(derivePathParams);
    const privateKey = await item.wallet.getDerivedPrivateKey({
      mnemonic: mnemonic,
      hdPath: derivedPath
    });
    const newAddressParams = { privateKey };
    const address = await item.wallet.getNewAddress(newAddressParams);
    let addressResult = address.address;
    if (item.name === 'Toncoin') {
      addressResult = isProd
        ? address.address
        : ton.Address.parse(address.address).toString({
            bounceable: false,
            testOnly: true
          });
    }
    return { wallet: item.wallet, privateKey, derivedPath, address: addressResult, publicKey: address.publicKey };
  }
};
export const handleGenerateAccount = async (data: ChainTypeList, index: number, mnemonic: string) => {
  const arr = handleGenerateChain(data) as CoinTypeList;
  const arrAll = arr.map(async (item: CoinType) => {
    const { privateKey, derivedPath, address } = await handleGenerate(item, index, mnemonic);
    const walletInfo = {
      chainId: item.chainId!,
      coinType: item.label,
      name: item.name!,
      segwitType: item.segwitType ? item.segwitType : '',
      segwitName: item.segwitName ? item.segwitName : '',
      derivedPath,
      privateKey,
      address
    };
    if (address.publicKey) {
      Object.assign(walletInfo, {
        publicKey: address.publicKey
      });
    }
    return walletInfo;
  });
  const arrAccount = Promise.all(arrAll);
  return arrAccount;
};
export const handleWalletInfo = async (name: string, index: number, mnemonic: string, segwitType?: string) => {
  console.log('🚀 ~ file: wallet.ts:144 ~ handleWalletInfo ~ name:', name);
  const walletInfo = walletStore.getWallet(name);
  console.log('🚀 ~ file: wallet.ts:106 ~ handleWalletInfo ~ walletInfo:', walletInfo);
  if (walletInfo) {
    const derivePathParams = { index };
    if (walletInfo.network === 'BTC' && segwitType) {
      const hdPath = handleBitcoinPath(segwitType!, mnemonic, index);
      console.log('🚀 ~ file: wallet.ts:79 ~ handleGenerate ~ hdPath:', hdPath);
      const privateKey = await walletInfo.wallet.getDerivedPrivateKey(hdPath);
      console.log('🚀 ~ file: wallet.ts:78 ~ handleGenerate ~ privateKey:', privateKey);
      const addressType: AddressType = {
        privateKey: privateKey
      };
      if (segwitType !== 'legacy') {
        addressType.addressType = segwitType;
      }
      const info = await walletInfo.wallet.getNewAddress(addressType);
      return {
        wallet: walletInfo.wallet,
        privateKey,
        derivedPath: hdPath,
        address: info.address,
        publicKey: info.publicKey
      };
    } else if (walletInfo.name === 'Bitcoin Cash') {
      console.log(walletInfo.wallet.network());
      const derivedPath = await walletInfo.wallet.getDerivedPath(derivePathParams);
      const privateKey = await walletInfo.wallet.getDerivedPrivateKey({
        mnemonic: mnemonic,
        hdPath: derivedPath
      });
      const newAddressParams = { privateKey };
      const network = import.meta.env.MODE === 'production' ? Networks.mainnet : Networks.testnet;
      console.log('🚀 ~ file: wallet.ts:56 ~ handleGenerate ~ privateKey:', privateKey);
      const privateKeyTestnet = new PrivateKey(newAddressParams.privateKey, network);
      console.log('🚀 ~ file: wallet.ts:78 ~ handleAddress ~ privateKeyTestnet:', privateKeyTestnet);
      const publicKeyTestnet = privateKeyTestnet.toPublicKey();
      console.log('🚀 ~ file: wallet.ts:83 ~ handleAddress ~ publicKeyTestnet:', publicKeyTestnet.toString());
      const addressTestnet = new Address(publicKeyTestnet, network);
      const arrAddress = addressTestnet.toString().split(':');
      const address = arrAddress[1];
      return { privateKey, derivedPath, address, publicKey: publicKeyTestnet.toString() };
    } else {
      const derivedPath = await walletInfo.wallet.getDerivedPath(derivePathParams);
      const privateKey = await walletInfo.wallet.getDerivedPrivateKey({
        mnemonic: mnemonic,
        hdPath: derivedPath
      });
      const newAddressParams = { privateKey };
      const address = await walletInfo.wallet.getNewAddress(newAddressParams);
      return {
        wallet: walletInfo.wallet,
        privateKey,
        derivedPath,
        address: address.address,
        publicKey: address.publicKey
      };
    }
  }
};

export const handleWalletType = (name: string) => {
  return walletStore.getWallet(name);
};
