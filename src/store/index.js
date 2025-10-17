import { configureStore } from '@reduxjs/toolkit';
import createSagaMiddleware from 'redux-saga';
import quizReducer from './quizSlice';
import rootSaga from './sagas';

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: {
    quiz: quizReducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE']
      }
    }).concat(sagaMiddleware)
});

sagaMiddleware.run(rootSaga);

export default store;
