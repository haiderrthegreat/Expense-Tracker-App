import { configureStore } from '@reduxjs/toolkit';
import expenseReducer from './expenseslice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';

// persist config
const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
};

// wrap reducer
const persistedReducer = persistReducer(persistConfig, expenseReducer);

export const store = configureStore({
  reducer: {
    expenses: persistedReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);
