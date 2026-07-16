import { utils, Wallet } from 'ethers';
const AbiCoder = utils.AbiCoder;
const ADDRESS_PREFIX_REGEX = /^(41)/;
export default {
  wallet: (words: string) => {
    const walletInfo = Wallet.fromMnemonic(words);
    const privateKey = walletInfo.privateKey.replace('0x', '');
    const publicKey = walletInfo.publicKey.replace('0x', '');
    return { privateKey, publicKey };
  },
  publicKey: (privateKey: string) => {
    try {
      const wallet = new Wallet(privateKey);
      const { publicKey } = wallet;
      return publicKey.replace('0x', '');
    } catch (error) {
      return false;
    }
  },
  hdNode: (words: string, num: number = 0) => {
    const seed = utils.mnemonicToSeed(words);
    const hd = utils.HDNode.fromSeed(seed);
    // const masterNode = utils.HDNode.fromMnemonic(seed);
    const standardEthereum = hd.derivePath(`m/44'/60'/0'/0/${num}`);
    const privateKey = standardEthereum.privateKey.replace('0x', '');
    const publicKey = standardEthereum.publicKey.replace('0x', '');
    const wallet = new Wallet(privateKey);
    const { address } = wallet;
    return { privateKey, publicKey, address };
  },
  address: (privateKey: string) => {
    const wallet = new Wallet(privateKey);
    const { address } = wallet;
    return address;
  },
  isAddress(address: string) {
    return utils.isAddress(address);
  },
  parseUnits(num: string, decimals: string | number = 18) {
    return utils.parseUnits(num, decimals);
  },
  formatUnits(num: any, decimals: string | number = 18) {
    return utils.formatUnits(num, decimals);
  },
  async exportWallet(privateKey: string, pwd: string) {
    const wallet = new Wallet(privateKey);
    const { address } = wallet;
    const keyStore = await wallet.encrypt(pwd);
    return { keyStore, address };
  },
  async importWallet(json: any, pwd: string) {
    const wallet = await Wallet.fromEncryptedJson(json, pwd);
    const privateKey = wallet.privateKey.replace('0x', '');
    const { address } = wallet;
    return { address, privateKey };
  },
  encodeParams(inputs: any) {
    const typesValues = inputs;
    let parameters = '';
    if (typesValues.length == 0) return parameters;
    const abiCoder = new AbiCoder();
    const types = [];
    const values = [];
    for (let i = 0; i < typesValues.length; i++) {
      const { type } = typesValues[i];
      let { value } = typesValues[i];
      if (type == 'address') value = value.replace(ADDRESS_PREFIX_REGEX, '0x');
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      else if (type == 'address[]') value = value.map((v: any) => toHex(v).replace(ADDRESS_PREFIX_REGEX, '0x'));
      types.push(type);
      values.push(value);
    }

    console.log(types, values);
    try {
      parameters = abiCoder.encode(types, values).replace(/^(0x)/, '');
    } catch (ex) {
      console.log(ex);
    }
    return parameters;
  }
};
