"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, Volume2, ChevronDown, ChevronUp, MessageCircle, Heart, Users } from 'lucide-react';
import { TOPICS, LESSONS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

// Feeling data with emojis and colors
const FEELINGS = [
  { indonesian: "Baik-baik saja", english: "Very well", emoji: "😊", color: "bg-green-100 border-green-400 text-green-800" },
  { indonesian: "Biasa saja", english: "Okay / So-so", emoji: "😐", color: "bg-yellow-100 border-yellow-400 text-yellow-800" },
  { indonesian: "Kurang baik", english: "Not so fine", emoji: "😔", color: "bg-red-100 border-red-400 text-red-800" },
  { indonesian: "Senang", english: "Happy", emoji: "😄", color: "bg-pink-100 border-pink-400 text-pink-800" },
  { indonesian: "Sedih", english: "Sad", emoji: "😢", color: "bg-blue-100 border-blue-400 text-blue-800" },
  { indonesian: "Lelah", english: "Tired", emoji: "😴", color: "bg-purple-100 border-purple-400 text-purple-800" },
  { indonesian: "Lapar", english: "Hungry", emoji: "🍽️", color: "bg-orange-100 border-orange-400 text-orange-800" },
  { indonesian: "Haus", english: "Thirsty", emoji: "💧", color: "bg-cyan-100 border-cyan-400 text-cyan-800" },
];

export default function HowAreYouPage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3]);
  
  const topic = TOPICS.find((t) => t.slug === 'how-are-you');
  const lesson = LESSONS.find((l) => l.topicSlug === 'how-are-you');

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
      case 'feelings':
        return <Heart className="w-6 h-6" />;
      case 'conversation':
        return <Users className="w-6 h-6" />;
      default:
        return <MessageCircle className="w-6 h-6" />;
    }
  };

  const getSectionColors = (type: string) => {
    switch (type) {
      case 'feelings':
        return {
          border: 'border-pink-400',
          header: 'bg-gradient-to-r from-pink-100 to-red-100',
          icon: 'bg-pink-500 text-white'
        };
      case 'conversation':
        return {
          border: 'border-purple-400',
          header: 'bg-gradient-to-r from-purple-100 to-indigo-100',
          icon: 'bg-purple-500 text-white'
        };
      default:
        return {
          border: 'border-green-400',
          header: 'bg-gradient-to-r from-green-100 to-emerald-100',
          icon: 'bg-green-500 text-white'
        };
    }
  };

  // LESSON MODE
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-green-50 to-white min-h-screen">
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
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">😊</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              How Are You?
            </h1>
            <p className="text-green-100 text-xl">Apa Kabar?</p>
          </div>

          {/* Mode Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMode('flashcards')}
              className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg"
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

          {/* Key Phrase Box */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-green-200 mb-8">
            <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💬</span> Key Phrase
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <button
                onClick={() => speak("Apa kabar?")}
                className="bg-gradient-to-r from-green-400 to-emerald-500 text-white px-8 py-4 rounded-2xl font-bold text-2xl shadow-lg hover:shadow-xl transition transform hover:scale-105 flex items-center gap-3"
              >
                <Volume2 className="w-6 h-6" />
                Apa kabar?
              </button>
              <span className="text-2xl">→</span>
              <span className="text-xl text-gray-600 font-medium">How are you?</span>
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
                      {section.type === 'feelings' ? (
                        /* Feelings Grid */
                        <div className="space-y-6">
                          <p className="text-center text-gray-600 mb-4">
                            Click on each feeling to hear how to say it in Indonesian!
                          </p>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                            {FEELINGS.map((feeling, idx) => (
                              <button
                                key={idx}
                                onClick={() => speak(`Saya ${feeling.indonesian}`)}
                                className={`${feeling.color} border-2 rounded-2xl p-4 text-center transition transform hover:scale-105 shadow-md`}
                              >
                                <div className="text-4xl mb-2">{feeling.emoji}</div>
                                <div className="font-bold text-sm">{feeling.indonesian}</div>
                                <div className="text-xs opacity-75">{feeling.english}</div>
                              </button>
                            ))}
                          </div>
                          
                          {/* Sentence structure */}
                          <div className="bg-green-50 rounded-xl p-4 border-2 border-green-200 mt-6">
                            <h4 className="font-bold text-green-800 mb-2">📝 Sentence Pattern:</h4>
                            <div className="flex flex-wrap items-center justify-center gap-2 text-lg">
                              <span className="bg-white px-3 py-1 rounded-lg font-bold text-green-700">Saya</span>
                              <span className="text-gray-500">+</span>
                              <span className="bg-white px-3 py-1 rounded-lg font-bold text-blue-700">(feeling)</span>
                              <span className="text-gray-500">=</span>
                              <span className="text-gray-600">"I am (feeling)"</span>
                            </div>
                          </div>
                        </div>
                      ) : section.type === 'conversation' ? (
                        /* Conversation Layout */
                        <div className="space-y-4">
                          <p className="text-center text-gray-600 mb-4">
                            Practice this conversation with a partner!
                          </p>
                          <div className="space-y-3">
                            {section.content.map((line, idx) => (
                              <div 
                                key={idx}
                                className={`flex gap-4 ${idx % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                              >
                                <div className={`max-w-xs sm:max-w-sm rounded-2xl p-4 ${
                                  idx % 2 === 0 
                                    ? 'bg-blue-100 rounded-tl-none' 
                                    : 'bg-green-100 rounded-tr-none'
                                }`}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-2xl">{idx % 2 === 0 ? '👤' : '👥'}</span>
                                    <span className="text-xs text-gray-500">
                                      {idx % 2 === 0 ? 'Person A' : 'Person B'}
                                    </span>
                                  </div>
                                  <button
                                    onClick={() => speak(line.indonesian)}
                                    className="flex items-center gap-2 text-left"
                                  >
                                    <Volume2 className="w-4 h-4 text-gray-400 flex-shrink-0" />
                                    <div>
                                      <p className="font-bold text-gray-800">{line.indonesian}</p>
                                      <p className="text-sm text-gray-500">{line.english}</p>
                                    </div>
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : (
                        /* Default Vocabulary Table */
                        <div className="overflow-hidden rounded-xl border border-gray-200">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-green-100">
                                <th className="text-left p-4 font-bold text-gray-700">
                                  <span className="flex items-center gap-2">
                                    <span className="text-xl">🇮🇩</span> Bahasa Indonesia
                                  </span>
                                </th>
                                <th className="text-left p-4 font-bold text-gray-700">
                                  <span className="flex items-center gap-2">
                                    <span className="text-xl">🇦🇺</span> English
                                  </span>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {section.content.map((item, idx) => (
                                <tr 
                                  key={idx} 
                                  className={`border-t border-gray-100 ${
                                    idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                  } hover:bg-green-50 transition`}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <button
                                        onClick={() => speak(item.indonesian)}
                                        className="p-2 bg-green-100 hover:bg-green-200 rounded-full transition"
                                      >
                                        <Volume2 className="w-4 h-4 text-green-600" />
                                      </button>
                                      <span className="font-bold text-gray-800 text-lg">
                                        {item.indonesian}
                                      </span>
                                    </div>
                                  </td>
                                  <td className="p-4 text-gray-600 text-lg">
                                    {item.english}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4 text-lg">Ready to test your knowledge?</p>
            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-r from-purple-500 to-green-500 hover:from-purple-600 hover:to-green-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
      <main className="py-12 px-4 bg-gradient-to-b from-blue-50 to-white min-h-screen">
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
              😊 How Are You? Flashcards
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
                className="bg-gradient-to-r from-purple-500 to-green-500 hover:from-purple-600 hover:to-green-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
              😊 How Are You? Quiz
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