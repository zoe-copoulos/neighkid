import { create } from "zustand";
import userSlice from './slices/user.slice.js';
import horseSlice from './slices/horse.slice.js';


// Combine all slices in the store:
const useStore = create((...args) => ({
  ...userSlice(...args),
  ...horseSlice(...args),
}))


export default useStore;
