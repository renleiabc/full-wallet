import { AssetsCommonAll, AssetsDetailParams } from '@/dataType';
import { handleAssetsDetails } from '@/plugins/request/api';
import util from '@/plugins/util';
import { Box, Divider } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import { Outlet, useParams, useSearchParams } from 'react-router-dom';
import MenuToken from '../componments/MenuToken';
import MutiContext from '../componments/MutiContext';

export const Component = () => {
  const current = util.getCache('current');
  const [searchParams] = useSearchParams();
  const query = searchParams.get('query');
  const { tokenIds, name, chainId } = useParams();
  const [assetsDetails, setAssetsDetails] = useState<AssetsCommonAll | null>(null);
  const [multiId, setMultiId] = useState(0);
  const [tokenId, setTokenId] = useState(0);
  const handleGetAssetsDetails = useCallback(async () => {
    const params: AssetsDetailParams = {
      walletId: current.walletId as string
    };
    if (query) {
      const obj = JSON.parse(decodeURIComponent(query!));
      params.multiId = Number(obj.multiId);
      setMultiId(Number(obj.multiId));
    }
    if (name) {
      params.tokenId = Number(tokenIds);
      setTokenId(Number(tokenIds));
    }
    const res = await handleAssetsDetails(params);
    if (res) {
      setAssetsDetails(res);
    } else {
      setAssetsDetails(null);
    }
  }, [current.walletId, name, query, tokenIds]);
  useEffect(() => {
    handleGetAssetsDetails();
  }, [handleGetAssetsDetails]);
  return (
    <MutiContext.Provider
      value={{
        mutiDetails: assetsDetails,
        multiId,
        tokenId,
        name: name ? name : '',
        chainId: chainId ? Number(chainId) : 0
      }}>
      <Box display="flex">
        <MenuToken></MenuToken>
        <Divider orientation="vertical" variant="middle" flexItem />
        <Box sx={{ ml: 5, flex: 1 }}>
          <Outlet />
        </Box>
      </Box>
    </MutiContext.Provider>
  );
};

Component.displayName = 'AssetsDateilsPage';
