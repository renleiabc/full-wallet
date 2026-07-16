const network = {
  production: {
    id: 1,
    name: 'IBAX-mainnet-hk1',
    rpc: 'https://mainnet-hk1.ibax.network:7079',
    networkId: 7,
    api: 'https://mainnet.jutkey.com:7023',
    blockexplorer: 'https://scan.ibax.network'
  },
  test: {
    id: 11,
    name: 'Test-1001',
    rpc: 'https://node1.ibax.io:3079',
    networkId: 1001,
    api: 'https://node5.ibax.io:7990',
    blockexplorer: 'https://node3.ibax.io:8810'
  },
  development: {
    id: 12,
    name: 'Local-99',
    rpc: 'http://192.168.1.213:7079',
    networkId: 99,
    api: 'http://192.168.1.213:7990',
    blockexplorer: 'https://testscan.ibax.network'
  }
};

export default network;
