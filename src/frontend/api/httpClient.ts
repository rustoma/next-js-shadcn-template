import axios from 'axios';

import type { AxiosRequestConfig, AxiosResponse, Method } from 'axios';

type CustomHeaders = Record<string, string>;
type Data = Record<string, unknown> | FormData;

interface Options extends AxiosRequestConfig {
  headers?: CustomHeaders;
  abortController?: AbortController;
  requestTimeout?: number;
}

const defaultHeaders = {
  'Content-Type': 'application/json',
};

const createHttpClient = (baseURL = '/api') => {
  const instance = axios.create({ baseURL });

  const getAuthHeaders = async () => ({});

  const getRequestHeaders = async (headers: CustomHeaders) => {
    const authHeaders = await getAuthHeaders();
    return { ...defaultHeaders, ...authHeaders, ...headers };
  };

  const request = async <T>(
    method: Method,
    url: string,
    data: Data | null = null,
    options: Options = {},
  ): Promise<AxiosResponse<T>> => {
    const { abortController, signal, requestTimeout } = options;
    const internalAbortController = signal ? null : (abortController ?? new AbortController());
    setTimeout(() => internalAbortController?.abort(), requestTimeout ?? 2000);

    const headers = await getRequestHeaders(options.headers ?? {});

    const config: AxiosRequestConfig = {
      method,
      url,
      headers,
      signal: signal ?? internalAbortController?.signal,
      ...(data && { data }),
    };

    try {
      const res = await instance<T>(config);
      // refreshTokenRetry = 0;
      return res;
    } catch (error) {
      console.error(error);

      throw error;
    }
  };

  return {
    get: <T>(url: string, options: Options = {}) => request<T>('get', url, null, options),
    post: <T>(url: string, data: Data, options: Options = {}) => request<T>('post', url, data, options),
    put: <T>(url: string, data: Data, options: Options = {}) => request<T>('put', url, data, options),
    delete: <T>(url: string, options: Options = {}) => request<T>('delete', url, null, options),
  };
};

export const httpClient = createHttpClient();
