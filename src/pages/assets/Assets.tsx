import { useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
export const Component = () => {
  const navigate = useNavigate();
  const location = useLocation();
  useEffect(() => {
    if (location.pathname === '/assets') {
      navigate({ pathname: `/assets/content` }, { replace: true });
    }
  }, [location.pathname, navigate]);
  return <Outlet />;
};

Component.displayName = 'AssetsPage';
