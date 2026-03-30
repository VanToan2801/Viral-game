import { create } from 'zustand';
import { useGameStore } from './gameStore';
import { useChatStore } from './chatStore';
import { audioManager } from '../utils/audioManager';

import { allQuestions } from '../data/questions';

export interface Question {
  id: string;
  text: string;
  options: { key: string; text: string }[];
  correctAnswer: string;
}

const MOCK_QUESTIONS: Question[] = allQuestions.map((q) => ({
  id: q.id,
  text: q.question,
  options: q.options.map((opt, i) => ({ 
    key: String.fromCharCode(65 + i), // A, B, C, D
    text: opt 
  })),
  correctAnswer: String.fromCharCode(65 + q.correctAnswer)
}));

interface QuestionState {
  currentQuestion: Question | null;
  questionTimer: number;
  questionMaxTimer: number;
  isAnswered: boolean;
  loadNextQuestion: () => void;
  decrementTimer: () => void;
  handleAnswer: (answer: string, username: string) => void;
}

export const useQuestionStore = create<QuestionState>((set, get) => ({
  currentQuestion: null,
  questionTimer: 15,
  questionMaxTimer: 15,
  isAnswered: false,

  loadNextQuestion: () => {
    const q = MOCK_QUESTIONS[Math.floor(Math.random() * MOCK_QUESTIONS.length)];
    // Base 15 seconds, gets shorter if boss is mad
    set({ currentQuestion: q, questionTimer: 15, questionMaxTimer: 15, isAnswered: false });
  },

  decrementTimer: () => {
    set((state) => {
      if (state.isAnswered) return state;
      const newTimer = state.questionTimer - 1;
      if (newTimer <= 0) {
        useGameStore.getState().damageTeam(500);
        audioManager.play('wrong');
        setTimeout(() => get().loadNextQuestion(), 1000);
        return { questionTimer: 0 };
      }
      return { questionTimer: newTimer };
    });
  },

  handleAnswer: (answer: string, username: string) => {
    const { currentQuestion: q, isAnswered } = get();
    if (!q || isAnswered) return;

    set({ isAnswered: true });

    if (answer.toUpperCase() === q.correctAnswer) {
      useGameStore.getState().attackBoss(100);
      useChatStore.getState().addMessage({ username, text: `${answer} ⚔️ +100 SÁT THƯƠNG` });
      audioManager.play('correct');
      audioManager.play('hit');
      
      // Fast transition
      setTimeout(() => get().loadNextQuestion(), 800);
    } else {
      useGameStore.getState().damageTeam(50);
      useGameStore.getState().healBoss(200);
      useChatStore.getState().addMessage({ username, text: `${answer} ❌ SAI! -50 MÁU & BOSS +200 MÁU` });
      audioManager.play('wrong');
      audioManager.play('boss_attack');

      // Slightly slower transition for failed answer
      setTimeout(() => get().loadNextQuestion(), 1500);
    }
  }
}));
