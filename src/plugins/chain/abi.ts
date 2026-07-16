import * as cryptoLib from '@okxweb3/crypto-lib';
const tokensTransfer = '0xa9059cbb';
const swapExactETHForTokens = '0x7ff36ab5';
const swapExactTokensForETH = '0x18cbafe5';
const swapExactTokensForTokens = '0x38ed1739';
const swapApprove = '0x095ea7b3';
export default {
  // generate token transfer input data
  inputDataTokensTransfer(amountIn: string, to: string) {
    const data =
      tokensTransfer +
      Array.prototype.map
        .call(cryptoLib.abi.RawEncode(['uint256', 'address'], [amountIn, to]), (x: number) =>
          `00${x.toString(16)}`.slice(-2)
        )
        .join('');
    return data;
  },
  // generate ETH exchange to token input data
  inputDataETHForTokens(amountOutMin: string, path: string[], to: string, deadline: number) {
    const data =
      swapExactETHForTokens +
      Array.prototype.map
        .call(
          cryptoLib.abi.RawEncode(['uint256', 'address[]', 'address', 'uint256'], [amountOutMin, path, to, deadline]),
          (x: number) => `00${x.toString(16)}`.slice(-2)
        )
        .join('');
    return data;
  },
  // generate token exchange to ETH input data
  inputDataTokensForETH(amountIn: string, amountOutMin: string, path: string[], to: string, deadline: number) {
    const data =
      swapExactTokensForETH +
      Array.prototype.map
        .call(
          cryptoLib.abi.RawEncode(
            ['uint256', 'uint256', 'address[]', 'address', 'uint256'],
            [amountIn, amountOutMin, path, to, deadline]
          ),
          (x: number) => `00${x.toString(16)}`.slice(-2)
        )
        .join('');
    return data;
  },
  // generate token exchange to token input data
  inputDataTokensForTokens(amountIn: string, amountOutMin: string, path: string[], to: string, deadline: number) {
    const data =
      swapExactTokensForTokens +
      Array.prototype.map
        .call(
          cryptoLib.abi.RawEncode(
            ['uint256', 'uint256', 'address[]', 'address', 'uint256'],
            [amountIn, amountOutMin, path, to, deadline]
          ),
          (x: number) => `00${x.toString(16)}`.slice(-2)
        )
        .join('');
    return data;
  },
  // generate approve input data
  inputDataApprove(address: string, amountIn: string) {
    const data =
      swapApprove +
      Array.prototype.map
        .call(cryptoLib.abi.RawEncode(['address', 'uint256'], [address, amountIn]), (x: number) =>
          `00${x.toString(16)}`.slice(-2)
        )
        .join('');
    return data;
  }
};
