
import { questions } from '../data/questions';
import { questionsMovies } from '../data/questionsMovies';
import { questionsGames } from '../data/questionsGames';

export const quizAPI = {
  
  fetchQuestions: async (category = 'football') => {
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    
    switch (category) {
      case 'football':
        return questions;
      case 'movies':
        return questionsMovies;
      case 'games':
        return questionsGames;
      default:
        return questions;
    }
  },

  
  submitQuizResults: async (results) => {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    //  здесь должен быть POST запрос
   
    
    console.log('Quiz results submitted:', results);
    return { success: true, message: 'Results saved successfully' };
  },

 
  getUserStats: async (userId) => {
    await new Promise(resolve => setTimeout(resolve, 300));
    
    // В реальном приложении здесь был бы GET запрос
    
    return {
      totalQuizzes: 15,
      averageScore: 78,
      bestScore: 95,
      totalQuestions: 75
    };
  }
};

export default quizAPI;
