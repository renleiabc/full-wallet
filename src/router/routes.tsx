import Panel from '@/pages/panel/Panel';
import type { RouteObject } from 'react-router-dom';

const Routes: RouteObject[] = [
  {
    index: true,
    element: <Panel />,
    loader: () => {
      return {
        title: 'nav.panel'
      };
    }
  },
  {
    path: '/panel',
    element: <Panel />,
    loader: () => {
      return {
        title: 'nav.panel'
      };
    },
    children: [
      {
        index: true,
        lazy: () => import('@/pages/panel/PanelContent'),
        loader: () => {
          return {
            title: 'nav.panel'
          };
        }
      },
      {
        path: '/panel/:name/:chainId',
        // Single route in lazy file
        lazy: () => import('@/pages/panel/PanelChain'),
        loader: () => {
          return {
            title: 'nav.assets'
          };
        }
      }
    ]
  },
  {
    path: '/assets',
    // Single route in lazy file
    lazy: () => import('@/pages/assets/Assets'),
    loader: () => {
      return {
        title: 'nav.assets'
      };
    },
    children: [
      {
        path: 'content',
        // Single route in lazy file
        lazy: () => import('@/pages/assets/AssetsOutlet'),
        loader: () => {
          return {
            title: 'nav.assets'
          };
        },
        children: [
          {
            index: true,
            // Single route in lazy file
            lazy: () => import('@/pages/assets/AssetsAll'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: ':name/:chainId',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/AssetsOthers'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          }
        ]
      },
      {
        path: 'details',
        // Single route in lazy file
        lazy: () => import('@/pages/assets/dateils/AssetsDateils'),
        loader: () => {
          return {
            title: 'nav.assets'
          };
        },
        children: [
          {
            index: true,
            // Single route in lazy file
            lazy: () => import('@/pages/assets/dateils/AssetsDetailsAll'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: ':name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/dateils/AssetsDetailsOthers'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'transfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/Transfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'ethtransfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/EthTransfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'bitcointransfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/BitcoinTransfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'tronTransfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/TronTransfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'solanaTransfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/SolanaTransfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'tonTransfer/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/transfer/TonTransfer'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          },
          {
            path: 'swap/:name/:chainId/:tokenIds',
            // Single route in lazy file
            lazy: () => import('@/pages/assets/dateils/Swap'),
            loader: () => {
              return {
                title: 'nav.assets'
              };
            }
          }
        ]
      }
    ]
  },
  {
    path: '/swap',
    // Single route in lazy file
    lazy: () => import('@/pages/swap/SwapToken'),
    loader: () => {
      return {
        title: 'assets.swap'
      };
    }
  },
  {
    path: '/blockChain',
    // Single route in lazy file
    lazy: () => import('@/pages/blockChain/BlockChain'),
    loader: () => {
      return {
        title: 'nav.blockChain'
      };
    }
  },
  {
    path: '/community',
    // Single route in lazy file
    lazy: () => import('@/pages/community/Community'),
    loader: () => {
      return {
        title: 'nav.community'
      };
    }
  },
  {
    path: '/colorSystem',
    lazy: () => import('@/pages/system/ColorSystem'),
    loader: () => {
      return {
        title: 'nav.colorSystem'
      };
    }
  },
  {
    path: '/message',
    lazy: () => import('@/pages/message/Message'),
    loader: () => {
      return {
        title: 'nav.message'
      };
    }
  },
  {
    path: '/setting',
    lazy: () => import('@/pages/setting/Setting'),
    loader: () => {
      return {
        title: 'login.sign'
      };
    }
  }
];
export default Routes;
