"use client";

import React, { useState } from 'react';
import { Volume2, RotateCcw } from 'lucide-react';
import { VocabularyWord } from '@/lib/data';

interface FlashcardProps {
  word: VocabularyWord;
  onNext: () => void;
  onPrevious: () => void;
  currentIndex: number;
  totalCards: number;
}

export default function Flashcard({ word, onNext, onPrevious, currentIndex, totalCards }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  return (
    <div className="max-w-md mx-auto">
      {/* Progress */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-gray-500 font-bold">
          Card {currentIndex + 1} of {totalCards}
        </span>
        <div className="flex gap-1">
          {Array.from({ length: totalCards }).map((_, i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full transition-all ${
                i <= currentIndex ? 'bg-green-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Flashcard */}
      <div 
        onClick={handleFlip}
        className="relative h-80 cursor-pointer perspective-1000"
      >
        <div className={`absolute inset-0 transition-all duration-500 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front - Indonesian */}
          <div className={`absolute inset-0 bg-gradient-to-br from-red-400 to-red-600 rounded-3xl p-8 flex flex-col items-center justify-center shadow-2xl backface-hidden ${isFlipped ? 'invisible' : ''}`}>
            <div className="text-7xl mb-6">{word.image}</div>
            <div className="text-4xl font-extrabold text-white mb-2">
              {word.indonesian}
            </div>
            <div className="text-white/80 text-lg font-medium">
              /{word.pronunciation}/
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                speak(word.indonesian);
              }}
              className="mt-4 bg-white/20 hover:bg-white/30 text-white p-3 rounded-full transition transform hover:scale-110"
            >
              <Volume2 className="w-6 h-6" />
            </button>
            <p className="text-white/60 text-sm mt-4">Tap to flip!</p>
          </div>

          {/* Back - English */}
          <div className={`absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl p-8 flex flex-col items-center justify-center shadow-2xl rotate-y-180 backface-hidden ${!isFlipped ? 'invisible' : ''}`}>
            <div className="text-7xl mb-6">{word.image}</div>
            <div className="text-4xl font-extrabold text-white mb-2">
              {word.english}
            </div>
            <div className="text-white/80 text-lg font-medium">
              = {word.indonesian}
            </div>
            <p className="text-white/60 text-sm mt-4">Tap to flip back!</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-6">
        <button
          onClick={onPrevious}
          disabled={currentIndex === 0}
          className="px-6 py-3 bg-gray-200 hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed rounded-full font-bold text-gray-700 transition transform hover:scale-105"
        >
          ← Previous
        </button>
        <button
          onClick={() => setIsFlipped(false)}
          className="p-3 bg-yellow-400 hover:bg-yellow-500 rounded-full transition transform hover:scale-110"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
        <button
          onClick={() => {
            setIsFlipped(false);
            onNext();
          }}
          className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-bold transition transform hover:scale-105"
        >
          Next →
        </button>
      </div>

      {/* Custom CSS for 3D flip */}
      <style jsx>{`
        .perspective-1000 {
          perspective: 1000px;
        }
        .transform-style-preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}