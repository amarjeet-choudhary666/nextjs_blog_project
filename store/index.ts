import { configureStore, ThunkAction, Action } from '@reduxjs/toolkit';
import createSagaMiddleware, { Task } from 'redux-saga';
import { createWrapper, Context, HYDRATE } from 'next-redux-wrapper';
import { combineReducers } from 'redux';
import authReducer from './slices/authSlice';
import postsReducer from './slices/postsSlice';
import rootSaga from './rootSaga';

// Combine reducers with HYDRATE handling for SSR
const combinedReducer = combineReducers({
  auth: authReducer,
  posts: postsReducer,
});

const reducer = (state: ReturnType<typeof combinedReducer> | undefined, action: any) => {
  if (action.type === HYDRATE) {
    return {
      ...state,
      ...action.payload,
    } as ReturnType<typeof combinedReducer>;
  }
  return combinedReducer(state, action);
};

export const makeStore = (_context: Context) => {
  const sagaMiddleware = createSagaMiddleware();
  const store = configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({ thunk: false, serializableCheck: false }).concat(sagaMiddleware),
    devTools: process.env.NODE_ENV !== 'production',
  });

  // Run sagas
  (store as any).sagaTask = sagaMiddleware.run(rootSaga);
  return store;
};

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = ReturnType<typeof makeStore>['dispatch'];
export type RootState = ReturnType<ReturnType<typeof makeStore>['getState']>;
export type AppThunk<ReturnTypeType = void> = ThunkAction<
  ReturnTypeType,
  RootState,
  unknown,
  Action
>;

export const wrapper = createWrapper(makeStore, { debug: false });


