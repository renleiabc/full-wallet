import * as bip39 from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english';

export default {
  generateMnemonic: (count: number = 128) => {
    const mnemonic = bip39.generateMnemonic(wordlist, count);
    return mnemonic;
  },
  verifyMnemonic(words: string) {
    return bip39.validateMnemonic(words, wordlist);
  }
};
