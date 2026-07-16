import { useDispatch, useSelector, shallowEqual } from 'react-redux';
import type { TypedUseSelectorHook } from 'react-redux';
import type { EntityId } from '@reduxjs/toolkit';
import type { RootState, AppDispatch } from '@/store';

export type useEntityId = EntityId;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = (params) => {
  // 也可以通过使用 shallowEqual 来优化 useSelector 的使用，该用于比较对象的键和值是否相等。例如：
  return useSelector(params, shallowEqual);
};
