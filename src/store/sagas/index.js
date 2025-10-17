import { all, fork } from 'redux-saga/effects';
import { watchQuizSagas } from '../quizSaga.js';

export default function* rootSaga() {
  yield all([
    fork(watchQuizSagas)
  ]);
}
