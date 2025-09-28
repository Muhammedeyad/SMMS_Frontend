import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import userReducer from './slices/userSlice';
import menuReducer from './slices/menuSlice';
import headerReducer from './slices/headerSlice';
import devoteeRegistrationReducer from './slices/devotee-registration-slice';
import { branchReducer } from './slices/branch-management-slice';

const rootReducer = combineReducers({
  user: userReducer,
  menu: menuReducer,
  header: headerReducer,
  devoteeRegistration: devoteeRegistrationReducer,
  branch: branchReducer
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['user', 'menu', 'devoteeRegistration'],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
      immutableCheck: {
        // Ignore these paths to improve performance with large state updates
        ignoredPaths: [
          'devoteeRegistration.personalInformation',
          'devoteeRegistration.professionalDetails',
          'devoteeRegistration.jatagamNativityDetails',
          'devoteeRegistration.additionalDetails',
          'devoteeRegistration.familyDetails',
        ],
        // Increase warning threshold for large state updates
        warnAfter: 64,
      },
      
    }),
    devTools: true
});

export const persistor = persistStore(store);
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
