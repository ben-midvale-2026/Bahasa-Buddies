"use client";

import React, { useState, useEffect } from 'react';
import { Check, X, Star, RotateCcw } from 'lucide-react';
import { VocabularyWord } from '@/lib/data';
import confetti from '@/lib/confetti';

interface QuizProps {
  words: VocabularyWord[];
  onComplete: (score: number) => void;
}

export default function Quiz({ words, onComplete }: QuizProps) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [options, setOptions] = useState<string[]>([]);

  useEffect(() => {
    generateOptions();
  }, [currentQuestion]);

  const generateOptions = () => {
    const correctAnswer = words[currentQuestion].english;
    const otherWords = words
      .filter((_, i) => i !== currentQuestion)
      .map(w => w.english)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    const allOptions = [...otherWords, correctAnswer].sort(() => Math.random() - 0.5);
    setOptions(allOptions);
  };

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    const isCorrect = answer === words[currentQuestion].english;
    if (isCorrect) {
      setScore(score + 1);
      triggerConfetti();
    }

    setTimeout(() => {
      if (currentQuestion < words.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
      } else {
        setIsComplete(true);
        onComplete(score + (isCorrect ? 1 : 0));
      }
    }, 1500);
  };

  const triggerConfetti = () => {
    // Simple confetti effect
    const colors = ['#ff0000', '#ffd700', '#00ff00', '#00bfff', '#ff69b4'];
    for (let i = 0; i < 50; i++) {
      const confetti = document.createElement('div');
      confetti.style.cssText = `
        position: fixed;
        width: 10px;
        height: 10px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        left: ${Math.random() * 100}vw;
        top: -10px;
        border-radius: 50%;
        pointer-events: none;
        animation: fall ${2 + Math.random() * 2}s linear forwards;
        z-index: 9999;
      `;
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setIsComplete(false);
  };

  if (isComplete) {
    const percentage = Math.round((score / words.length) * 100);
    return (
      <div className="text-center py-12">
        <div className="text-8xl mb-6">
          {percentage >= 80 ? '🏆' : percentage >= 60 ? '⭐' : '💪'}
        </div>
        <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
          {percentage >= 80 ? 'Amazing!' : percentage >= 60 ? 'Good Job!' : 'Keep Practicing!'}
        </h2>
        <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
          {score} / {words.length}
        </div>
        <p className="text-xl text-gray-600 mb-8">
          You got {percentage}% correct!
        </p>
        <div className="flex gap-3 justify-center">
          {Array.from({ length: 3 }).map((_, i) => (
            <Star 
              key={i}
              className={`w-12 h-12 ${
                percentage >= (i + 1) * 33 
                  ? 'text-yellow-400 fill-yellow-400' 
                  : 'text-gray-300'
              }`}
            />
          ))}
        </div>
        <button
          onClick={resetQuiz}
          className="mt-8 px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-bold text-lg hover:shadow-xl transition transform hover:scale-105 flex items-center gap-2 mx-auto"
        >
          <RotateCcw className="w-5 h-5" />
          Try Again
        </button>

        <style jsx global>{`
          @keyframes fall {
            to {
              transform: translateY(100vh) rotate(720deg);
              opacity: 0;
            }
          }
        `}</style>
      </div>
    );
  }

  const currentWord = words[currentQuestion];

  return (
    <div className="max-w-lg mx-auto">
      {/* Progress */}
      <div className="mb-6">
        <div className="flex justify-between text-sm font-bold text-gray-600 mb-2">
          <span>Question {currentQuestion + 1} of {words.length}</span>
          <span>Score: {score} ⭐</span>
        </div>
        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-green-400 to-green-600 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / words.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-8 text-center mb-6 shadow-2xl">
        <div className="text-7xl mb-4">{currentWord.image}</div>
        <p className="text-white/80 text-lg mb-2">What does this mean?</p>
        <h2 className="text-4xl font-extrabold text-white">
          {currentWord.indonesian}
        </h2>
        <p className="text-white/60 mt-2">/{currentWord.pronunciation}/</p>
      </div>

      {/* Options */}
      <div className="grid grid-cols-2 gap-4">
        {options.map((option, index) => {
          const isCorrect = option === currentWord.english;
          const isSelected = selectedAnswer === option;
          
          let buttonClass = "p-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 border-4 ";
          
          if (showResult) {
            if (isCorrect) {
              buttonClass += "bg-green-100 border-green-500 text-green-700";
            } else if (isSelected && !isCorrect) {
              buttonClass += "bg-red-100 border-red-500 text-red-700";
            } else {
              buttonClass += "bg-gray-100 border-gray-200 text-gray-400";
            }
          } else {
            buttonClass += "bg-white border-gray-200 text-gray-700 hover:border-indigo-400 hover:bg-indigo-50";
          }

          return (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              disabled={showResult}
              className={buttonClass}
            >
              <span className="flex items-center justify-center gap-2">
                {option}
                {showResult && isCorrect && <Check className="w-5 h-5 text-green-600" />}
                {showResult && isSelected && !isCorrect && <X className="w-5 h-5 text-red-600" />}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}