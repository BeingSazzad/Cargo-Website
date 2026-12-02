import { configureStore } from '@reduxjs/toolkit';
import cargoReducer from './slices/cargoSlice';

export const store = configureStore({
  reducer: {
    cargo: cargoReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
