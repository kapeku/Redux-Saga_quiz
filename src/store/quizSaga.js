import { call, put, takeEvery, select } from 'redux-saga/effects';
import { 
  FETCH_QUESTIONS_REQUEST,
  SHUFFLE_QUESTIONS_REQUEST,
  ANSWER_QUESTION_REQUEST,
  FINISH_QUIZ_REQUEST,
  RESTART_QUIZ_REQUEST,
  START_QUIZ_REQUEST,
  fetchQuestionsRequest,
  fetchQuestionsSuccess,
  fetchQuestionsFailure,
  shuffleQuestionsSuccess,
  answerQuestionSuccess,
  finishQuizSuccess,
  restartQuizSuccess
} from './quizSlice';
import quizAPI from '../services/api';

//  асинхронное получение вопросов

function* fetchQuestionsSaga(action) {
  try {
    console.log('Saga: Starting fetchQuestionsSaga');
    const category = action.payload || 'football';
    yield put(fetchQuestionsRequest());
    console.log('Saga: Dispatched fetchQuestionsRequest');
    const questions = yield call(quizAPI.fetchQuestions, category);
    console.log('Saga: Received questions', questions.length);
    yield put(fetchQuestionsSuccess(questions));
    console.log('Saga: Dispatched fetchQuestionsSuccess');
  } catch (error) {
    console.error('Saga: Error in fetchQuestionsSaga', error);
    yield put(fetchQuestionsFailure(error.message));
  }
}


function* startQuizSaga(action) {
  try {
    console.log('Saga: Starting quiz with category', action.payload);
    yield put({ type: 'quiz/startQuiz', payload: action.payload });
    yield call(fetchQuestionsSaga, action);
  } catch (error) {
    console.error('Saga: Error in startQuizSaga', error);
  }
}

function* shuffleQuestionsSaga() {
  try {
    const state = yield select();
    const questions = state.quiz.questions;
    
    //задержка
    yield call(() => new Promise(resolve => setTimeout(resolve, 200)));
    
    
    const shuffled = [...questions];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    
    const shuffledQuestions = shuffled.map(q => ({
      ...q,
      answers: [...q.answers].sort(() => Math.random() - 0.5)
    }));
    
    yield put(shuffleQuestionsSuccess(shuffledQuestions));
  } catch (error) {
    console.error('Error shuffling questions:', error);
  }
}

function* answerQuestionSaga(action) {
  try {
    const { questionIndex, answerIndex, isCorrect } = action.payload;
    
    
    yield call(() => new Promise(resolve => setTimeout(resolve, 100)));
    
    yield put(answerQuestionSuccess({
      questionIndex,
      answerIndex,
      isCorrect
    }));
  } catch (error) {
    console.error('Error answering question:', error);
  }
}

function* finishQuizSaga() {
  try {
    const state = yield select();
    const quizResults = {
      score: state.quiz.score,
      totalQuestions: state.quiz.shuffledQuestions.length,
      answeredQuestions: state.quiz.answeredQuestions,
      selectedAnswers: state.quiz.selectedAnswers,
      isCorrectByQuestion: state.quiz.isCorrectByQuestion,
      completedAt: new Date().toISOString()
    };
    
    
    yield call(quizAPI.submitQuizResults, quizResults);
    
    yield put(finishQuizSuccess());
  } catch (error) {
    console.error('Error finishing quiz:', error);
    yield put(finishQuizSuccess());
  }
}

function* restartQuizSaga() {
  try {
    
    yield call(() => new Promise(resolve => setTimeout(resolve, 200)));
    
    yield put(restartQuizSuccess());
  } catch (error) {
    console.error('Error restarting quiz:', error);
  }
}

export function* watchQuizSagas() {
  yield takeEvery(START_QUIZ_REQUEST, startQuizSaga);
  yield takeEvery(FETCH_QUESTIONS_REQUEST, fetchQuestionsSaga);
  yield takeEvery(SHUFFLE_QUESTIONS_REQUEST, shuffleQuestionsSaga);
  yield takeEvery(ANSWER_QUESTION_REQUEST, answerQuestionSaga);
  yield takeEvery(FINISH_QUIZ_REQUEST, finishQuizSaga);
  yield takeEvery(RESTART_QUIZ_REQUEST, restartQuizSaga);
}
