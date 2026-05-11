import { useSelector } from 'react-redux';
import type { RootState, AppDispatch } from '@/store';
import { useDispatch } from 'react-redux';

// Custom hooks with typed dispatch and state
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();
