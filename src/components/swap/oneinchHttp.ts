// Configuration of Axios
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import axios from 'axios';
// Add request interceptor
const service = axios.create({
  timeout: 60000
});
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig | any) => {
    config.headers['Content-Type'] = 'application/json; charset=utf-8';
    // config.cache = 'no-cache';
    config.baseURL = `/api`;
    const bearer = 'Bearer EDOGrZ1khqzIobu3oVwYNL04qruHajVh';
    config.headers.Authorization = bearer;
    /*  const token = util.getCacheToken('token');
    if (token) {
      const bearer = token ? `Bearer ${token}` : '';
      config.headers.Authorization = bearer;
    } */
    return config;
  },
  (error) => {
    console.log('🚀 ~ file: iswap.ts:23 ~ error:', error);
    //  Response error handling
    return Promise.reject(error);
  }
);
// Add response interceptor
service.interceptors.response.use(
  (response: AxiosResponse) => {
    try {
      if (response.status === 401 || response.status === -402) {
        // util.removeCacheToken('token');
        //   window.location.href = '/login';
        return Promise.reject(response);
      }
      if (response.status === 200) {
        return Promise.resolve(response.data);
      }
      return Promise.reject(response);
    } catch (error) {
      console.log('🚀 ~ file: iswap.ts:42 ~ error:', error);
      return Promise.reject(response);
    }
  },
  (error) => {
    /* try {
      console.log('🚀 ~ file: iswap.ts:38 ~ error:', error);
      const response = error.response || {};
      if (response.status === 401 || response.status === 403) {
        // errorHandle(response.status, response.data.message);
        return Promise.reject(new Error(error.response));
      }
      if (error.code === 'ERR_NETWORK') {
        return alert(error.message);
      }
      console.log('The link has been broken');
    } catch (error: any) {
      if (error.code === 'ERR_NETWORK') {
        return alert(error.message);
      }
    } */
    if (error.response) {
      const status = error.response.status;
      if (status === 401 || status === 403) {
        //  window.location.href = '/login';
        // util.removeCacheToken('token');
      } else if (status === 500) {
        console.error('Internal server error, please try again later...');
      } else {
        console.error(`Error: ${status}, ${error.response.data.message}`);
      }
    } else if (error.request) {
      console.error('No response received from the server');
    } else {
      console.error('Request error:', error.message);
    }
    // return Promise.reject(error);
    throw error;
  }
);
// console.log(service);
const http = {
  request: service,
  /**
   * methods: request
   * @param url request address
   * @param params request params
   */
  get(url: string, params?: any) {
    params = {
      ...params
    };
    const config = {
      method: 'get',
      url,
      params
    };
    if (params) {
      config.params = params;
    }
    return service(config);
  },
  fetch(url: string, params?: any) {
    params = {
      ...params
    };
    const config = {
      method: 'get',
      url,
      paramsData: params
    };
    return service(config);
  },
  post(url: string, params?: any) {
    const config: any = {
      url,
      method: 'post'
    };
    if (params) config.data = params;
    return service(config);
  }
};
// export
export default http;
