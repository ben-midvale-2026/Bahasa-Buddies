"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, Music, Volume2, ChevronDown, ChevronUp, Hash, HelpCircle, RotateCcw, Check, X } from 'lucide-react';
import { TOPICS, LESSONS, COUNTING_ITEMS, NUMBER_WORDS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

// Bingo Card Component
const BingoGame = () => {
  const [calledNumbers, setCalledNumbers] = useState<number[]>([]);
  const [currentCall, setCurrentCall] = useState<number | null>(null);
  const [bingoCard, setBingoCard] = useState<number[]>([]);
  const [markedNumbers, setMarkedNumbers] = useState<number[]>([]);

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const generateCard = () => {
    const numbers: number[] = [];
    while (numbers.length < 9) {
      const num = Math.floor(Math.random() * 10) + 1;
      if (!numbers.includes(num)) {
        numbers.push(num);
      }
    }
    setBingoCard(numbers);
    setMarkedNumbers([]);
    setCalledNumbers([]);
    setCurrentCall(null);
  };

  const callNumber = () => {
    const availableNumbers = [];
    for (let i = 1; i <= 10; i++) {
      if (!calledNumbers.includes(i)) {
        availableNumbers.push(i);
      }
    }
    if (availableNumbers.length > 0) {
      const randomIndex = Math.floor(Math.random() * availableNumbers.length);
      const newNumber = availableNumbers[randomIndex];
      setCurrentCall(newNumber);
      setCalledNumbers([...calledNumbers, newNumber]);
      
      setTimeout(() => speak(NUMBER_WORDS[newNumber]), 300);
    }
  };

  const markNumber = (num: number) => {
    if (calledNumbers.includes(num) && !markedNumbers.includes(num)) {
      setMarkedNumbers([...markedNumbers, num]);
    }
  };

  const checkBingo = () => {
    const winPatterns = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];
    
    for (const pattern of winPatterns) {
      if (pattern.every(idx => markedNumbers.includes(bingoCard[idx]))) {
        return true;
      }
    }
    return false;
  };

  const hasBingo = checkBingo();

  if (bingoCard.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-6xl mb-4">🎯</div>
        <h3 className="text-2xl font-bold text-gray-800 mb-4">Number Bingo!</h3>
        <p className="text-gray-600 mb-2">Practice Indonesian numbers with a fun bingo game!</p>
        <p className="text-gray-500 text-sm mb-6">Get 3 in a row to win!</p>
        <button
          onClick={generateCard}
          className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg transition transform hover:scale-105 shadow-lg"
        >
          Start Game 🎮
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasBingo && (
        <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-6 text-center animate-pulse shadow-xl">
          <div className="text-5xl mb-2">🎉🏆🎉</div>
          <h3 className="text-3xl font-extrabold text-white">BINGO!</h3>
          <p className="text-yellow-100 text-lg">Selamat! Congratulations!</p>
        </div>
      )}

      <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-center shadow-lg">
        <p className="text-green-100 mb-2 font-medium">Current Number:</p>
        {currentCall ? (
          <div>
            <div className="text-7xl font-extrabold text-white mb-3">{currentCall}</div>
            <button
              onClick={() => speak(NUMBER_WORDS[currentCall])}
              className="inline-flex items-center gap-2 bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-full font-bold transition text-lg"
            >
              <Volume2 className="w-6 h-6" />
              {NUMBER_WORDS[currentCall]}
            </button>
          </div>
        ) : (
          <div className="text-5xl text-white/50 py-4">?</div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200">
        <h4 className="text-center font-bold text-gray-800 mb-4 text-lg">Your Bingo Card</h4>
        <div className="grid grid-cols-3 gap-3 max-w-xs mx-auto">
          {bingoCard.map((num, idx) => (
            <button
              key={idx}
              onClick={() => markNumber(num)}
              disabled={!calledNumbers.includes(num)}
              className={`aspect-square rounded-xl text-2xl font-bold transition transform hover:scale-105 shadow ${
                markedNumbers.includes(num)
                  ? 'bg-green-500 text-white shadow-green-300'
                  : calledNumbers.includes(num)
                  ? 'bg-yellow-100 text-yellow-800 border-3 border-yellow-400 animate-pulse cursor-pointer'
                  : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
        <p className="text-center text-gray-500 text-sm mt-4">
          Click numbers when they are called!
        </p>
      </div>

      <div className="flex flex-col sm:flex-row justify-center gap-4">
        <button
          onClick={callNumber}
          disabled={calledNumbers.length >= 10 || hasBingo}
          className="bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white px-8 py-4 rounded-full font-bold text-lg transition transform hover:scale-105 shadow-lg"
        >
          📢 Call Number
        </button>
        <button
          onClick={generateCard}
          className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-4 rounded-full font-bold transition inline-flex items-center justify-center gap-2"
        >
          <RotateCcw className="w-5 h-5" />
          New Game
        </button>
      </div>

      <div className="bg-gray-100 rounded-xl p-4">
        <p className="text-sm text-gray-600 mb-3 font-medium">Numbers called ({calledNumbers.length}/10):</p>
        <div className="flex flex-wrap gap-2">
          {calledNumbers.length === 0 ? (
            <span className="text-gray-400 text-sm">No numbers called yet. Click "Call Number" to start!</span>
          ) : (
            calledNumbers.map(num => (
              <button
                key={num}
                onClick={() => speak(NUMBER_WORDS[num])}
                className="bg-white px-4 py-2 rounded-full text-sm font-bold text-gray-700 hover:bg-green-50 transition shadow-sm"
              >
                {num} - {NUMBER_WORDS[num]}
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Multiple Choice Counting Game Component - 10 Questions
const CountingGame = () => {
  const [currentItem, setCurrentItem] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [options, setOptions] = useState<string[]>([]);

  const item = COUNTING_ITEMS[currentItem];
  const totalQuestions = COUNTING_ITEMS.length;
  const correctAnswer = NUMBER_WORDS[item.count];

  // Generate multiple choice options
  useEffect(() => {
    generateOptions();
  }, [currentItem]);

  const generateOptions = () => {
    const correct = NUMBER_WORDS[item.count];
    const allNumbers = Object.values(NUMBER_WORDS);
    const wrongOptions: string[] = [];
    
    // Get 3 wrong answers
    while (wrongOptions.length < 3) {
      const randomWord = allNumbers[Math.floor(Math.random() * allNumbers.length)];
      if (randomWord !== correct && !wrongOptions.includes(randomWord)) {
        wrongOptions.push(randomWord);
      }
    }
    
    // Combine and shuffle
    const allOptions = [correct, ...wrongOptions];
    const shuffled = allOptions.sort(() => Math.random() - 0.5);
    setOptions(shuffled);
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleAnswer = (answer: string) => {
    if (showResult) return;
    
    setSelectedAnswer(answer);
    setShowResult(true);
    
    if (answer === correctAnswer) {
      setScore(score + 1);
    }
  };

  const nextItem = () => {
    if (currentItem < totalQuestions - 1) {
      setCurrentItem(currentItem + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setCompleted(true);
    }
  };

  const resetGame = () => {
    setCurrentItem(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setCompleted(false);
  };

  // Results Screen
  if (completed) {
    const percentage = Math.round((score / totalQuestions) * 100);
    const starsEarned = Math.ceil(score / 2);
    
    return (
      <div className="text-center py-8">
        <div className="text-7xl mb-4">
          {percentage >= 80 ? '🏆' : percentage >= 60 ? '🌟' : '💪'}
        </div>
        <h3 className="text-3xl font-bold text-gray-800 mb-2">
          {percentage >= 80 ? 'Luar biasa! Amazing!' : 
           percentage >= 60 ? 'Bagus! Good job!' : 
           'Terus berlatih! Keep practicing!'}
        </h3>
        <div className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-500 mb-4">
          {score} / {totalQuestions}
        </div>
        <p className="text-xl text-gray-600 mb-6">
          You got {percentage}% correct!
        </p>
        
        {/* Stars */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3, 4, 5].map((star) => (
            <span 
              key={star} 
              className={`text-5xl transition-all duration-300 ${
                star <= starsEarned ? 'animate-bounce' : 'opacity-20 grayscale'
              }`}
              style={{ animationDelay: `${star * 0.1}s` }}
            >
              ⭐
            </span>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-4 rounded-full font-bold text-xl transition transform hover:scale-105 inline-flex items-center gap-3 shadow-xl"
        >
          <RotateCcw className="w-6 h-6" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-gray-600 font-bold">
            Question {currentItem + 1} of {totalQuestions}
          </span>
          <span className="text-green-600 font-bold text-lg">
            Score: {score} ⭐
          </span>
        </div>
        <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-500"
            style={{ width: `${((currentItem + 1) / totalQuestions) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl p-8 text-center shadow-xl">
        <p className="text-white/90 mb-2 text-xl font-medium">Ada berapa {item.name}?</p>
        <p className="text-white/70 mb-6 text-lg">How many {item.englishName} are there?</p>
        
        {/* Items Display */}
        <div className="bg-white/20 backdrop-blur rounded-2xl p-6 mb-6">
          <div className="flex flex-wrap justify-center gap-4">
            {Array.from({ length: item.count }).map((_, idx) => (
              <span 
                key={idx} 
                className="text-5xl sm:text-6xl transform hover:scale-125 transition-transform cursor-default"
              >
                {item.emoji}
              </span>
            ))}
          </div>
        </div>

        {/* Multiple Choice Options */}
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {options.map((option, idx) => {
            const isCorrect = option === correctAnswer;
            const isSelected = selectedAnswer === option;
            
            let buttonClass = "p-4 rounded-2xl font-bold text-xl transition-all transform border-4 ";
            
            if (showResult) {
              if (isCorrect) {
                buttonClass += "bg-green-400 border-green-500 text-white scale-105";
              } else if (isSelected && !isCorrect) {
                buttonClass += "bg-red-400 border-red-500 text-white";
              } else {
                buttonClass += "bg-white/50 border-white/50 text-white/50";
              }
            } else {
              buttonClass += "bg-white border-white text-purple-600 hover:scale-105 hover:border-yellow-300 cursor-pointer";
            }

            return (
              <button
                key={idx}
                onClick={() => handleAnswer(option)}
                disabled={showResult}
                className={buttonClass}
              >
                <span className="flex items-center justify-center gap-2">
                  {option}
                  {showResult && isCorrect && <Check className="w-6 h-6" />}
                  {showResult && isSelected && !isCorrect && <X className="w-6 h-6" />}
                </span>
              </button>
            );
          })}
        </div>

        {/* Result Feedback */}
        {showResult && (
          <div className="mt-6 space-y-4">
            {selectedAnswer === correctAnswer ? (
              <div className="bg-green-400 text-white px-6 py-4 rounded-2xl inline-flex items-center gap-3 shadow-lg">
                <Check className="w-7 h-7" />
                <span className="font-bold text-xl">Benar! Correct! 🎉</span>
              </div>
            ) : (
              <div className="bg-red-400 text-white px-6 py-4 rounded-2xl inline-flex items-center gap-3 shadow-lg">
                <X className="w-7 h-7" />
                <span className="font-bold text-xl">The answer is: {correctAnswer} ({item.count})</span>
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row justify-center gap-3">
              <button
                onClick={() => speak(correctAnswer)}
                className="bg-white/20 hover:bg-white/30 text-white px-6 py-3 rounded-full font-medium transition inline-flex items-center justify-center gap-2 text-lg"
              >
                <Volume2 className="w-5 h-5" />
                Listen: {correctAnswer}
              </button>

              <button
                onClick={nextItem}
                className="bg-white text-purple-600 px-8 py-3 rounded-full font-bold text-lg transition transform hover:scale-105 shadow-lg"
              >
                {currentItem < totalQuestions - 1 ? "Next Question →" : "See Results 🏆"}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Hint Box */}
      <div className="bg-yellow-50 rounded-xl p-4 text-center border-2 border-yellow-300">
        <p className="text-yellow-800 font-medium">
          💡 <strong>Hint:</strong> Count the items and choose the correct Indonesian number!
        </p>
      </div>

      {/* Quick Reference */}
      <div className="bg-white rounded-xl p-4 shadow-md border border-gray-200">
        <p className="text-sm text-gray-600 mb-3 text-center font-bold">Number Reference (click to hear):</p>
        <div className="flex flex-wrap justify-center gap-2">
          {Object.entries(NUMBER_WORDS).map(([num, word]) => (
            <button
              key={num}
              onClick={() => speak(word)}
              className="bg-purple-50 hover:bg-purple-100 px-3 py-2 rounded-lg text-sm font-bold text-purple-700 transition"
            >
              {num} = {word}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default function NumbersPage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3, 4]);
  
  const topic = TOPICS.find((t) => t.slug === 'numbers');
  const lesson = LESSONS.find((l) => l.topicSlug === 'numbers');

  if (!topic || !lesson) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🤔</div>
          <h1 className="text-2xl font-bold text-gray-800">Content not found</h1>
          <Link href="/learn" className="text-blue-500 hover:underline mt-4 block">
            Go back to topics
          </Link>
        </div>
      </div>
    );
  }

  const toggleSection = (id: number) => {
    setExpandedSections(prev => 
      prev.includes(id) 
        ? prev.filter(s => s !== id)
        : [...prev, id]
    );
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'id-ID';
      utterance.rate = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleNextCard = () => {
    if (currentCard < topic.words.length - 1) {
      setCurrentCard(currentCard + 1);
    }
  };

  const handlePreviousCard = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1);
    }
  };

  const handleQuizComplete = (score: number) => {
    console.log(`Quiz completed with score: ${score}/${topic.words.length}`);
  };

  const getSectionIcon = (type: string) => {
    switch (type) {
      case 'song':
        return <Music className="w-6 h-6" />;
      case 'game':
        return <Gamepad2 className="w-6 h-6" />;
      case 'counting':
        return <HelpCircle className="w-6 h-6" />;
      default:
        return <Hash className="w-6 h-6" />;
    }
  };

  const getSectionColors = (type: string) => {
    switch (type) {
      case 'song':
        return {
          border: 'border-yellow-400',
          header: 'bg-gradient-to-r from-yellow-100 to-orange-100',
          icon: 'bg-yellow-400 text-yellow-900'
        };
      case 'game':
        return {
          border: 'border-green-400',
          header: 'bg-gradient-to-r from-green-100 to-emerald-100',
          icon: 'bg-green-500 text-white'
        };
      case 'counting':
        return {
          border: 'border-purple-400',
          header: 'bg-gradient-to-r from-purple-100 to-pink-100',
          icon: 'bg-purple-500 text-white'
        };
      default:
        return {
          border: 'border-blue-300',
          header: 'bg-gradient-to-r from-blue-100 to-indigo-100',
          icon: 'bg-blue-500 text-white'
        };
    }
  };

  // LESSON MODE
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-blue-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-6 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Topics
          </Link>

          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">🔢</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              Numbers
            </h1>
            <p className="text-blue-100 text-xl">Angka</p>
          </div>

          {/* Mode Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMode('flashcards')}
              className="flex items-center justify-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg"
            >
              <BookOpen className="w-6 h-6" />
              Practice Flashcards
            </button>
            <button
              onClick={() => setMode('quiz')}
              className="flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg"
            >
              <Gamepad2 className="w-6 h-6" />
              Take Quiz
            </button>
          </div>

          {/* Quick Number Reference */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-blue-200 mb-8">
            <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">🔢</span> Quick Reference - Click to hear!
            </h3>
            <div className="grid grid-cols-5 gap-3">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                <button
                  key={num}
                  onClick={() => speak(NUMBER_WORDS[num])}
                  className="bg-gradient-to-br from-blue-50 to-indigo-100 hover:from-blue-100 hover:to-indigo-200 rounded-xl p-3 text-center transition transform hover:scale-110 shadow-md"
                >
                  <div className="text-3xl font-extrabold text-blue-600">{num}</div>
                  <div className="text-sm text-gray-700 font-medium">{NUMBER_WORDS[num]}</div>
                  <Volume2 className="w-4 h-4 mx-auto mt-1 text-blue-400" />
                </button>
              ))}
            </div>
          </div>

          {/* Lesson Sections */}
          <div className="space-y-6">
            {lesson.sections.map((section) => {
              const colors = getSectionColors(section.type);
              
              return (
                <div 
                  key={section.id} 
                  className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${colors.border}`}
                >
                  {/* Section Header */}
                  <button
                    onClick={() => toggleSection(section.id)}
                    className={`w-full p-6 flex items-center justify-between ${colors.header} transition hover:brightness-95`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow ${colors.icon}`}>
                        {getSectionIcon(section.type)}
                      </div>
                      <div className="text-left">
                        <h2 className="text-xl font-extrabold text-gray-800">
                          {section.id}. {section.title}
                        </h2>
                        <p className="text-gray-500">
                          {section.id}. {section.titleEnglish}
                        </p>
                      </div>
                    </div>
                    {expandedSections.includes(section.id) ? (
                      <ChevronUp className="w-6 h-6 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-400" />
                    )}
                  </button>

                  {/* Section Content */}
                  {expandedSections.includes(section.id) && (
                    <div className="p-6">
                      {section.type === 'vocabulary' ? (
                        /* Number Grid */
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
                          {section.content.map((item, idx) => (
                            <button
                              key={idx}
                              onClick={() => speak(item.indonesian)}
                              className="bg-gradient-to-br from-blue-50 to-indigo-100 hover:from-blue-100 hover:to-indigo-200 rounded-2xl p-4 text-center transition transform hover:scale-105 border-2 border-blue-200 shadow-md"
                            >
                              <div className="text-4xl font-extrabold text-blue-600 mb-2">
                                {idx + 1}
                              </div>
                              <div className="font-bold text-gray-800 text-lg">{item.indonesian}</div>
                              <div className="text-sm text-gray-500">{item.english}</div>
                              <Volume2 className="w-5 h-5 mx-auto mt-2 text-blue-400" />
                            </button>
                          ))}
                        </div>
                      ) : section.type === 'song' ? (
                        /* Song Layout */
                        <div className="space-y-6">
                          <div className="bg-yellow-50 rounded-xl p-4 text-center border-2 border-yellow-200">
                            <p className="text-yellow-800 font-medium text-lg">
                              🎵 Sing along with the flower counting song!
                            </p>
                          </div>

                          <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
                              <h3 className="font-bold text-yellow-800 mb-4 flex items-center gap-2 text-lg">
                                <span className="text-2xl">🇮🇩</span> Bahasa Indonesia
                              </h3>
                              <div className="space-y-3">
                                {section.content.map((line, idx) => (
                                  <div key={idx} className="flex items-center gap-3">
                                    <button
                                      onClick={() => speak(line.indonesian)}
                                      className="p-2 hover:bg-yellow-200 rounded-full transition flex-shrink-0"
                                    >
                                      <Volume2 className="w-5 h-5 text-yellow-600" />
                                    </button>
                                    <p className="text-gray-800 italic text-lg">
                                      {line.indonesian}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                              <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2 text-lg">
                                <span className="text-2xl">🇦🇺</span> English
                              </h3>
                              <div className="space-y-3">
                                {section.content.map((line, idx) => (
                                  <p key={idx} className="text-gray-600 text-lg py-2">
                                    {line.english}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>

                          {/* Flower Visual */}
                          <div className="bg-green-50 rounded-xl p-6 text-center border-2 border-green-200">
                            <p className="text-green-700 mb-4 font-medium text-lg">Count the flowers! 🌸</p>
                            <div className="flex flex-wrap justify-center gap-3">
                              {Array.from({ length: 10 }).map((_, idx) => (
                                <span 
                                  key={idx} 
                                  className="text-4xl hover:scale-125 transition-transform cursor-default"
                                >
                                  {idx < 3 ? '🌸' : idx < 6 ? '🌺' : idx < 9 ? '🌻' : '🌷'}
                                </span>
                              ))}
                            </div>
                            <p className="text-green-600 mt-4 font-bold">
                              Sepuluh bunga-bunga! (Ten flowers!)
                            </p>
                          </div>
                        </div>
                      ) : section.type === 'game' ? (
                        /* Bingo Game */
                        <BingoGame />
                      ) : section.type === 'counting' ? (
                        /* Multiple Choice Counting Game - 10 Questions */
                        <CountingGame />
                      ) : null}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom CTA */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4 text-lg">Ready to test your knowledge?</p>
            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
            >
              Take the Quiz! 🎮
            </button>
          </div>
        </div>
      </main>
    );
  }

  // FLASHCARD MODE
  if (mode === 'flashcards') {
    return (
      <main className="py-12 px-4 bg-gradient-to-b from-indigo-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => {
              setMode('lesson');
              setCurrentCard(0);
            }}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lesson
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              🔢 Numbers Flashcards
            </h1>
            <p className="text-gray-500 mt-2">Click the card to flip it!</p>
          </div>

          <Flashcard
            word={topic.words[currentCard]}
            onNext={handleNextCard}
            onPrevious={handlePreviousCard}
            currentIndex={currentCard}
            totalCards={topic.words.length}
          />

          {currentCard === topic.words.length - 1 && (
            <div className="text-center mt-8">
              <button
                onClick={() => setMode('quiz')}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
              >
                Ready for the Quiz? 🎮
              </button>
            </div>
          )}
        </div>
      </main>
    );
  }

  // QUIZ MODE
  if (mode === 'quiz') {
    return (
      <main className="py-12 px-4 bg-gradient-to-b from-purple-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setMode('lesson')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lesson
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              🔢 Numbers Quiz
            </h1>
            <p className="text-gray-500 mt-2">Match the Indonesian word to its English meaning!</p>
          </div>

          <Quiz words={topic.words} onComplete={handleQuizComplete} />
        </div>
      </main>
    );
  }

  return null;
}