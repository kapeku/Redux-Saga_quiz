import { createSlice, createAction } from '@reduxjs/toolkit';

const initialState = {
  currentQuestion: 0,
  score: 0,
  isFinished: false,
  answeredQuestions: [],
  selectedAnswers: {},
  isCorrectByQuestion: {},
  questions: [],
  shuffledQuestions: [],
  loading: false,
  error: null,
  category: null,
  showWelcome: true
};

// Action creators 
export const FETCH_QUESTIONS_REQUEST = createAction('FETCH_QUESTIONS_REQUEST');
export const SHUFFLE_QUESTIONS_REQUEST = createAction('SHUFFLE_QUESTIONS_REQUEST');
export const ANSWER_QUESTION_REQUEST = createAction('ANSWER_QUESTION_REQUEST');
export const FINISH_QUIZ_REQUEST = createAction('FINISH_QUIZ_REQUEST');
export const RESTART_QUIZ_REQUEST = createAction('RESTART_QUIZ_REQUEST');
export const START_QUIZ_REQUEST = createAction('START_QUIZ_REQUEST');

const quizSlice = createSlice({
  name: 'quiz',
  initialState,
  reducers: {
    fetchQuestionsRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    fetchQuestionsSuccess: (state, action) => {
      state.questions = action.payload;
      state.loading = false;
      state.error = null;
    },
    startQuiz: (state, action) => {
      state.category = action.payload;
      state.showWelcome = false;
      state.loading = true;
    },
    fetchQuestionsFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    setQuestions: (state, action) => {
      state.questions = action.payload;
    },
    shuffleQuestionsSuccess: (state, action) => {
      state.shuffledQuestions = action.payload;
    },
    setShuffledQuestions: (state, action) => {
      state.shuffledQuestions = action.payload;
    },
    answerQuestionSuccess: (state, action) => {
      const { questionIndex, answerIndex, isCorrect } = action.payload;
      
      
      if (state.answeredQuestions.includes(questionIndex)) {
        return;
      }

      
      state.selectedAnswers[questionIndex] = answerIndex;
      state.isCorrectByQuestion[questionIndex] = isCorrect;
      state.answeredQuestions.push(questionIndex);

      
      if (isCorrect) {
        state.score += 1;
      }
    },
    answerQuestion: (state, action) => {
      const { questionIndex, answerIndex, isCorrect } = action.payload;
      
      
      if (state.answeredQuestions.includes(questionIndex)) {
        return;
      }

      
      state.selectedAnswers[questionIndex] = answerIndex;
      state.isCorrectByQuestion[questionIndex] = isCorrect;
      state.answeredQuestions.push(questionIndex);

     
      if (isCorrect) {
        state.score += 1;
      }
    },
    goToQuestion: (state, action) => {
      const questionIndex = action.payload;
      if (questionIndex >= 0 && questionIndex < state.shuffledQuestions.length) {
        state.currentQuestion = questionIndex;
      }
    },
    finishQuizSuccess: (state) => {
      state.isFinished = true;
    },
    finishQuiz: (state) => {
      state.isFinished = true;
    },
    restartQuizSuccess: (state) => {
      state.currentQuestion = 0;
      state.score = 0;
      state.isFinished = false;
      state.answeredQuestions = [];
      state.selectedAnswers = {};
      state.isCorrectByQuestion = {};
      state.showWelcome = true;
      state.category = null;
    },
    restartQuiz: (state) => {
      state.currentQuestion = 0;
      state.score = 0;
      state.isFinished = false;
      state.answeredQuestions = [];
      state.selectedAnswers = {};
      state.isCorrectByQuestion = {};
    },
    shuffleQuestions: (state) => {
      
      const shuffled = [...state.questions];
      for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
      }
      
      
      state.shuffledQuestions = shuffled.map(q => ({
        ...q,
        answers: [...q.answers].sort(() => Math.random() - 0.5)
      }));
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  }
});

export const {
  fetchQuestionsRequest,
  fetchQuestionsSuccess,
  fetchQuestionsFailure,
  startQuiz,
  setQuestions,
  shuffleQuestionsSuccess,
  setShuffledQuestions,
  answerQuestionSuccess,
  answerQuestion,
  goToQuestion,
  finishQuizSuccess,
  finishQuiz,
  restartQuizSuccess,
  restartQuiz,
  shuffleQuestions,
  setLoading,
  clearError
} = quizSlice.actions;

export default quizSlice.reducer;
