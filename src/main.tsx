import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
import ThemeContent from '@/theme/content/content';
import { Provider } from 'react-redux';
import { store } from '@/store';
ReactDOM.createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    {/*  <React.StrictMode> */}
    <ThemeContent>
      <App />
    </ThemeContent>
    {/*  </React.StrictMode> */}
  </Provider>
);
