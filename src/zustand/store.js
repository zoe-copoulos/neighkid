import { create } from 'zustand';
import userSlice from './slices/user.slice.js';
import horseSlice from './slices/horse.slice.js';
import weatherSlice from './slices/weather.slice.js';

// Combine all slices in the store:
const useStore = create((...args) => ({
  ...userSlice(...args),
  ...horseSlice(...args),
  ...weatherSlice(...args)
}));

export default useStore;
