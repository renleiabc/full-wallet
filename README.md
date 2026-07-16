# 全链钱包 React + TypeScript + Vite + Reduxjs toolkit + material UI

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

### Installation

1. Clone the repository:

```bash
git clone https://lib.chain.gs/web3-wallet/interface.git
cd interface
```

2. Install the dependencies:

```bash
pnpm install
```

3. Start the development:

```bash
pnpm dev
```

4. Start the application:

```bash
pnpm build
pnpm preview
```

5. Open your browser and navigate to:

```
http://localhost:5300
```

# 关键点注释

1. 在src/network/local.ts文件当中配置的是不同环境当中，加载的接口地址

2. 在plugins/chain目录全链钱项目支持的链的配置，其中chainAll文件中，具有字段name，也是链名称的是当前支持项目支持的链(具体支持哪些链，根据接口all_chains来确定)。wallet文件是不同链，根据助记词生成私钥、地址的函数文件。

3. 在 src/plugins/keying 目录不同加密算法下，根据助记词生成私钥、公钥、地址的函数文件，本项目采用的是 keccak256 加密算法。

4. 在 src/plugins/lib IBAX 链数据签名算法的目录，如有疑问可以问后端或者合约开发人员。

5. 在src/datatype/index是本项目变量、对象、数组、API请求返回数据的数据类型。

6. 在src/plugins/request是请求数据目录，其实api文件是各个API接口请求函数封装，其他文件是不同请求axios封装。

7. 目前IBAX的算法是KECCAK256，sha256算法不需要，如果需要就要进行elliptic.ec('p256')的研究，否则会产生BUG(Invalid y value for curve)
   Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type aware lint rules:

- Configure the top-level `parserOptions` property like this:

```js
export default {
  // other rules...
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
    project: ['./tsconfig.json', './tsconfig.node.json'],
    tsconfigRootDir: __dirname
  }
};
```

- Replace `plugin:@typescript-eslint/recommended` to `plugin:@typescript-eslint/recommended-type-checked` or `plugin:@typescript-eslint/strict-type-checked`
- Optionally add `plugin:@typescript-eslint/stylistic-type-checked`
- Install [eslint-plugin-react](https://github.com/jsx-eslint/eslint-plugin-react) and add `plugin:react/recommended` & `plugin:react/jsx-runtime` to the `extends` list
