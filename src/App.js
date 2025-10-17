import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import QuizHeader from "./components/QuizHeader";
import Question from "./components/Question";
import Result from "./components/Result";
import QuizStats from "./components/QuizStats";
import QuestionNavigation from "./components/QuestionNavigation";
import WelcomeScreen from "./components/WelcomeScreen";
import { 
  START_QUIZ_REQUEST,
  SHUFFLE_QUESTIONS_REQUEST,
  ANSWER_QUESTION_REQUEST,
  FINISH_QUIZ_REQUEST,
  RESTART_QUIZ_REQUEST,
  goToQuestion 
} from "./store/quizSlice";

export default function App() {
  const dispatch = useDispatch();
  const {
    currentQuestion,
    score,
    isFinished,
    answeredQuestions,
    selectedAnswers,
    isCorrectByQuestion,
    shuffledQuestions,
    questions,
    loading,
    error,
    category,
    showWelcome
  } = useSelector(state => state.quiz);

  // Эффект для перемешивания вопросов после их загрузки
  useEffect(() => {
    console.log('App: Checking shuffle condition', { 
      shuffledQuestionsLength: shuffledQuestions.length, 
      loading, 
      questionsLength: questions?.length 
    });
    if (shuffledQuestions.length === 0 && !loading && questions.length > 0) {
      console.log('App: Dispatching SHUFFLE_QUESTIONS_REQUEST');
      dispatch(SHUFFLE_QUESTIONS_REQUEST());
    }
  }, [dispatch, shuffledQuestions.length, loading, questions.length]);

  const handleStartQuiz = (category) => {
    console.log('App: Starting quiz with category', category);
    dispatch(START_QUIZ_REQUEST(category));
  };

  const handleAnswer = (isCorrect, answerIndex) => {
    dispatch(ANSWER_QUESTION_REQUEST({
      questionIndex: currentQuestion,
      answerIndex,
      isCorrect
    }));
  };

  const handleFinishQuiz = () => {
    dispatch(FINISH_QUIZ_REQUEST());
  };

  const handleRestart = () => {
    dispatch(RESTART_QUIZ_REQUEST());
    dispatch(SHUFFLE_QUESTIONS_REQUEST());
  };

  const handleGoToQuestion = (questionIndex) => {
    dispatch(goToQuestion(questionIndex));
  };

  
  if (showWelcome) {
    return (
      <div className="max-w-4xl mx-auto mt-10 p-4">
        <div className="bg-white border rounded-lg shadow-lg overflow-hidden">
          <WelcomeScreen onStartQuiz={handleStartQuiz} />
        </div>
      </div>
    );
  }

  console.log('App render:', { 
    loading, 
    error, 
    questionsLength: questions?.length, 
    shuffledQuestionsLength: shuffledQuestions?.length,
    category,
    showWelcome
  });

  if (loading) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Загрузка викторины...</p>
        <p className="text-sm text-gray-500">
          Категория: {category === 'football' ? 'Футбол' : 
                     category === 'movies' ? 'Фильмы' : 
                     category === 'games' ? 'Игры' : 'Неизвестная'}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-4 text-center">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
          <p className="font-bold">Ошибка загрузки</p>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (shuffledQuestions.length === 0) {
    return (
      <div className="max-w-lg mx-auto mt-10 p-4 text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-4 text-gray-600">Подготовка викторины...</p>
        <p className="text-sm text-gray-500">
          Категория: {category === 'football' ? 'Футбол' : 
                     category === 'movies' ? 'Фильмы' : 
                     category === 'games' ? 'Игры' : 'Неизвестная'}
        </p>
      </div>
    );
  }

  const hasAnsweredCurrent = answeredQuestions.includes(currentQuestion);
  const selectedIndexCurrent = selectedAnswers[currentQuestion];

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">
      <div className="bg-white border rounded-lg shadow-lg overflow-hidden">
        {!isFinished && (
          <>
            <QuizHeader 
              currentQuestion={currentQuestion} 
              totalQuestions={shuffledQuestions.length} 
            />
            
            <div className="p-6">
              <div className="flex gap-6">
                <div className="flex-1">
                  <Question 
                    question={shuffledQuestions[currentQuestion]} 
                    onAnswer={handleAnswer} 
                    hasAnswered={hasAnsweredCurrent}
                    selectedIndex={selectedIndexCurrent}
                    onFinishQuiz={handleFinishQuiz}
                    isLastQuestion={currentQuestion === shuffledQuestions.length - 1}
                    currentQuestionIndex={currentQuestion}
                    totalQuestions={shuffledQuestions.length}
                  />
                </div>
                
                <div className="w-64 space-y-4">
                  <QuizStats 
                    questions={shuffledQuestions}
                    answeredQuestions={answeredQuestions}
                    score={score}
                    currentQuestion={currentQuestion}
                  />
                  
                  <QuestionNavigation 
                    currentQuestion={currentQuestion}
                    totalQuestions={shuffledQuestions.length}
                    answeredQuestions={answeredQuestions}
                    onQuestionClick={handleGoToQuestion}
                    isCorrectByQuestion={isCorrectByQuestion}
                  />
                </div>
              </div>
            </div>
          </>
        )}
        
        {isFinished && (
          <Result 
            score={score} 
            total={shuffledQuestions.length} 
            onRestart={handleRestart}
            category={category}
          />
        )}
      </div>
    </div>
  );
}
