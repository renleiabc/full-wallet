import { env, TokenPair, TokenRoutes, TokenType } from '@/dataType';
import local from '@/network/local';
import { Address, beginCell, Cell, storeStateInit } from '@okxweb3/coin-ton';
import { abi } from '@okxweb3/crypto-lib';
import BigNumber from 'bignumber.js';
import copy from 'copy-to-clipboard';
import CryptoJS from 'crypto-js';
import md5 from 'crypto-js/md5';
import { v4, v5 } from 'uuid';
const num = 8;
const time = num * 60 * 60;
const TOKEN_TRANSFER_FUNCTION_SIGNATURE = '0xa9059cbb';
export default {
  generateWalletId(publicKey: string) {
    const hash = CryptoJS.SHA256(publicKey).toString();
    const walletId = v5(hash, v5.DNS);
    return walletId;
  },
  uuid() {
    return v4();
  },
  clearEmpty(name: string) {
    const str = name.replace(/\s*/g, '').toLocaleLowerCase();
    return str;
  },
  loadingInstance: '' as any,
  setCacheToken(key: string, token: string, expire = time) {
    const obj: TokenType = {
      token,
      time: Date.now() / 1000,
      expire
    };
    localStorage.setItem(key, JSON.stringify(obj));
  },
  getCacheToken(key: string) {
    const val = localStorage.getItem(key);
    if (!val) {
      return null;
    }
    const obj = JSON.parse(val!) as TokenType;
    if (obj.expire && Date.now() / 1000 - obj.time > obj.expire) {
      localStorage.removeItem(key);
      return null;
    }
    return obj.token;
  },
  removeCacheToken(key: string) {
    localStorage.removeItem(key);
  },
  setCache(name: string, data: any) {
    const md5Name = md5(name).toString();
    const type = typeof data;
    const info = { type, data };
    const string = encodeURIComponent(JSON.stringify(info));
    localStorage.setItem(md5Name, this.encryptAES(string, md5Name));
  },
  getCache(name: string) {
    // console.log(name);
    const md5Name = md5(name).toString();
    const strCache = localStorage.getItem(md5Name);
    if (strCache) {
      const strData = this.decryptAES(strCache, md5Name);
      try {
        const data = JSON.parse(decodeURIComponent(strData));
        // console.log(data);
        return data ? data.data : null;
      } catch (e) {
        console.log(e);
      }
    }
  },
  removeCache(name: string) {
    const md5Name = md5(name).toString();
    localStorage.removeItem(md5Name);
  },
  copyToClipboard(textToCopy: string) {
    copy(textToCopy, {
      debug: true,
      message: 'Press #{key} to copy'
    });
  },
  currNetwork() {
    return local[import.meta.env.MODE as env];
  },
  logoHash(logoHash: string) {
    const currNetwork = local[process.env.BUILD_ENV as env];
    return `${currNetwork.api}/api/v1/binaries/${logoHash}`;
  },
  cutZero(str: string) {
    let newstr = str.toString();
    //  console.log(num.indexOf('.') - 1);
    const leng = newstr.length - newstr.indexOf('.') - 1;
    if (newstr.indexOf('.') > -1) {
      for (let i = leng; i > 0; i -= 1) {
        if (newstr.lastIndexOf('0') > -1 && newstr.substring(newstr.length - 1) === String(0)) {
          const k = newstr.lastIndexOf('0');

          if (newstr.charAt(k - 1) === '.') {
            return newstr.substring(0, k - 1);
          }
          newstr = newstr.substring(0, k);
        } else {
          return newstr;
        }
      }
    }
    return str;
  },
  validateAddress(value: string) {
    if (value) {
      const regAddress = /^\d{4}-\d{4}-\d{4}-\d{4}-\d{4}$/;
      console.log(regAddress.test(value));
      return regAddress.test(value);
    }
  },
  encryptAES: (data: any, password: string) => {
    const key = CryptoJS.enc.Utf8.parse(password);
    const srcs = CryptoJS.enc.Utf8.parse(data);
    const encrypted = CryptoJS.AES.encrypt(srcs, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    return encrypted.toString();
  },
  decryptAES: (data: any, password: string) => {
    const key = CryptoJS.enc.Utf8.parse(password);
    const decrypt = CryptoJS.AES.decrypt(data, key, {
      mode: CryptoJS.mode.ECB,
      padding: CryptoJS.pad.Pkcs7
    });
    const decryptedStr = decrypt.toString(CryptoJS.enc.Utf8);
    return decryptedStr.toString();
  },
  format(num: string | number = '0') {
    const arr = String(num).split('.') || 0;
    const str = (arr[0] || 0).toString().replace(/(\d)(?=(?:\d{3})+$)/g, '$1,') + (arr[1] ? `.${arr[1]}` : '');
    return this.cutZero(str);
  },
  toFormat(num: string | number = '0') {
    const str = new BigNumber(num);
    return str.toFormat();
  },
  formatFixed(money: string | number = '0', digits = 12) {
    try {
      let balance = String(money) || '0';
      if (balance !== '0') {
        const BN = BigNumber.clone({ DECIMAL_PLACES: Math.abs(digits) });
        balance = BN(balance).shiftedBy(-digits).toFormat();
        return balance;
      }
      return '0';
    } catch (e) {
      return '0';
      // console.log(e);
    }
  },
  formatUnits(money: string | number = '0', digits = 12) {
    console.log('🚀 ~ file: util.ts:139 ~ formatUnits ~ money:', money);
    try {
      let balance = String(money) || '0';
      if (balance !== '0') {
        const BN = BigNumber.clone({ DECIMAL_PLACES: Math.abs(digits) });
        balance = BN(balance).shiftedBy(-digits).decimalPlaces(digits).toString(10);
        return balance;
        // return this.cutZero(balance);
      }
      return '0';
    } catch (e) {
      // console.log(e);
      return '0';
    }
  },
  parseUnits(money: string | number = '0', digits = 12) {
    try {
      let balance = String(money) || '0';
      if (balance !== '0') {
        const BN = BigNumber.clone({ DECIMAL_PLACES: Math.abs(digits) });
        balance = BN(balance).shiftedBy(digits).decimalPlaces(digits).toString(10);
        return balance;
      }
      return '0';
    } catch (e) {
      // console.log(e);
      return '0';
    }
  },
  fromPuls(value: string | number, value1: string | number) {
    value = String(value) || '0';
    value1 = String(value1) || '0';
    return BigNumber(value).plus(value1).toString();
  },
  times(num: string | number, times: string | number) {
    num = num ? num : 0;
    return new BigNumber(num).times(times).toString();
  },
  div(num: string | number, times: string | number) {
    num = num ? num : 0;
    return new BigNumber(num).div(times).toString();
  },
  formatDecimalPlaces(value: string | number = '0', digits: number) {
    try {
      const balance = String(value);
      const reg = new RegExp(`^\\d*(\\.?\\d{0,${digits}})`, 'g');
      const val = balance
        .replace(/[^\d^\\.?]+/g, '')
        .replace(/^0+(\d)/, '$1')
        .replace(/^\./, '0.');
      const arrMatch = val.match(reg);
      if (arrMatch?.length) {
        const value = arrMatch[0] || '';
        console.log('🚀 ~ file: util.ts:193 ~ formatDecimalPlaces ~ value:', value);
        return value;
      }
      if (balance === 'NaN') {
        return '';
      }
      return balance;
    } catch (e) {
      // console.log(e);
      return '0';
    }
  },
  comparedTo(value1: string | number, value2: string | number) {
    const first = new BigNumber(value1);
    const second = new BigNumber(value2);
    const value = first.comparedTo(second);
    const boo = value === 1 ? true : value === 0 ? true : false;
    return boo;
  },
  greaterThanZero(value1: string | number, value2: string | number) {
    const first = new BigNumber(value1);
    const second = new BigNumber(value2);
    const value = first.comparedTo(second);
    const boo = value === 1 ? true : false;
    return boo;
  },
  slippage(value: string, point: string) {
    const val = new BigNumber(value).times(point).div(100).toString();
    const result = new BigNumber(value).minus(val).decimalPlaces(6).toString();
    return result;
  },
  eventType: (num: number) => {
    let eventName = '';
    switch (num) {
      case 1:
        eventName = 'user.package';
        break;
      case 2:
        eventName = 'user.taxation';
        break;
      case 3:
        eventName = 'user.issue';
        break;
      case 4:
        eventName = 'user.create';
        break;
      case 5:
        eventName = 'user.iname';
        break;
      case 6:
        eventName = 'user.token';
        break;
      case 7:
        eventName = 'user.coin';
        break;
      case 8:
        eventName = 'user.private';
        break;
      case 9:
        eventName = 'user.foundation';
        break;
      case 10:
        eventName = 'user.team';
        break;
      case 11:
        eventName = 'user.partner';
        break;
      case 12:
        eventName = 'user.nft';
        break;
      case 13:
        eventName = 'user.mining';
        break;
      case 14:
        eventName = 'user.pledge';
        break;
      case 15:
        eventName = 'user.exchange';
        break;
      case 16:
        eventName = 'user.burning';
        break;
      case 17:
        eventName = 'user.detele';
        break;
      case 18:
        eventName = 'user.paid';
        break;
      case 19:
        eventName = 'user.nodes';
        break;
      case 20:
        eventName = 'user.voting';
        break;
      case 21:
        eventName = 'user.deposit';
        break;
      case 22:
        eventName = 'user.withdrawal';
        break;
      case 23:
        eventName = 'user.textcoin';
        break;
      case 25:
        eventName = 'user.privateye';
        break;
      case 26:
        eventName = 'user.offering';
        break;
      case 27:
        eventName = 'user.num';
        break;
      case 28:
        eventName = 'user.child';
        break;
      case 29:
        eventName = 'user.issuance';
        break;
      case 30:
        eventName = 'user.twonum';
        break;
      case 31:
        eventName = 'user.remove';
        break;
      case 32:
        eventName = 'user.airsend';
        break;
      case 33:
        eventName = 'user.aristack';
        break;
      case 34:
        eventName = 'user.getair';
        break;
      case 35:
        eventName = 'user.getstack';
        break;
      case 36:
        eventName = 'user.locking';
        break;
      case 37:
        eventName = 'user.createiname';
        break;
      case 38:
        eventName = 'user.cross';
        break;
      case 39:
        eventName = 'user.crosslock';
        break;
      case 41:
        eventName = 'user.destruction';
        break;
      default:
        eventName = 'unknown';
        break;
    }
    return eventName;
  },
  hasProperty(obj: { hasOwnProperty: (_arg0: string) => any }, prop: string) {
    return prop in obj && Object.prototype.hasOwnProperty.call(obj, prop);
  },
  contractData: (toAddress: string, value: string) => {
    const data =
      TOKEN_TRANSFER_FUNCTION_SIGNATURE +
      Array.prototype.map
        .call(abi.RawEncode(['address', 'uint256'], [toAddress, value]), (x: number) => `00${x.toString(16)}`.slice(-2))
        .join('');
    return data;
  },
  getJettonWalletAddress(address: string, jettonAddress: string, code: string) {
    const JETTON_WALLET_CODE = Cell.fromBoc(Buffer.from(code, 'hex'))[0];
    const JETTON_MASTER_ADDRESS = Address.parse(jettonAddress);
    const USER_ADDRESS = Address.parse(address);
    const jettonWalletStateInit = beginCell()
      .store(
        storeStateInit({
          code: JETTON_WALLET_CODE,
          data: beginCell()
            .storeCoins(0)
            .storeAddress(USER_ADDRESS)
            .storeAddress(JETTON_MASTER_ADDRESS)
            .storeRef(JETTON_WALLET_CODE)
            .endCell()
        })
      )
      .endCell();
    const userJettonWalletAddress = new Address(0, jettonWalletStateInit.hash()).toString();
    return userJettonWalletAddress;
  },
  getPath(data: TokenRoutes) {
    const route = data[0].route.path;
    const arrPath: string[] = [];
    route.forEach((item: TokenPair) => {
      if (item.zeroToOne) {
        arrPath.push(item.pair.token0.Address);
        arrPath.push(item.pair.token1.Address);
      } else {
        arrPath.push(item.pair.token1.Address);
        arrPath.push(item.pair.token0.Address);
      }
    });
    console.log(arrPath);
    if (arrPath) {
      const arr = arrPath.filter((item, index) => arrPath.indexOf(item) === index);
      return arr;
    }
    return null;
  },
  truncateMiddle(text: string, maxLength: number) {
    if (text.length <= maxLength) return text;
    const half = Math.floor((maxLength - 3) / 2);
    return text.slice(0, half) + '...' + text.slice(-half);
  },
  urlSearchParams(params: any) {
    const searchParams = new URLSearchParams();
    for (const key in params) {
      searchParams.set(key, params[key]);
    }
    return searchParams;
  },
  nativeTokenAddress(chainId: number | string) {
    let tokenAddress = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE';
    switch (chainId) {
      case 195:
        tokenAddress = '1002000';
        break;
      case 501:
        tokenAddress = '11111111111111111111111111111111';
        break;
      case 607:
        tokenAddress = 'EQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAM9c';
        break;
      case 784:
        tokenAddress = '0x2::sui::SUI';
        break;
      default:
        tokenAddress = '0xEeeeeEeeeEeEeeEeEeEeeEEEeeeeEeeeeeeeEEeE';
        break;
    }
    return tokenAddress;
  }
};
