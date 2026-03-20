import { createAlova, Method } from 'alova';
import AdapterTaro from '@alova/adapter-taro';
const taroAdapter = AdapterTaro()

console.log('[ taroAdapter.statesHook ] >', taroAdapter.statesHook)

export const alovaInstance = createAlova({
  ...taroAdapter,
  timeout: 10000, // 10s
  cacheFor: {
    get: 10 * 1000,
    post: 5 * 1000,
  },
});
