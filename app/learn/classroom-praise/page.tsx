"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, Volume2, ChevronDown, ChevronUp, Star, MessageCircle, Sparkles } from 'lucide-react';
import { TOPICS, LESSONS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

// Praise words with emojis and celebration colors
const PRAISE_CARDS = [
  { indonesian: "Bagus!", english: "Good!", emoji: "👍", color: "from-green-400 to-emerald-500" },
  { indonesian: "Bagus sekali!", english: "Very good!", emoji: "👏", color: "from-blue-400 to-indigo-500" },
  { indonesian: "Hebat!", english: "Great!", emoji: "🌟", color: "from-yellow-400 to-orange-500" },
  { indonesian: "Luar biasa!", english: "Amazing!", emoji: "🏆", color: "from-purple-400 to-pink-500" },
  { indonesian: "Fantastik!", english: "Fantastic!", emoji: "✨", color: "from-pink-400 to-rose-500" },
  { indonesian: "Menarik!", english: "Interesting!", emoji: "🤩", color: "from-cyan-400 to-blue-500" },
  { indonesian: "Kreatif!", english: "Creative!", emoji: "🎨", color: "from-orange-400 to-red-500" },
  { indonesian: "Pintar!", english: "Smart!", emoji: "🧠", color: "from-teal-400 to-green-500" },
];

export default function ClassroomPraisePage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3]);
  const [celebratingWord, setCelebratingWord] = useState<string | null>(null);
  
  const topic = TOPICS.find((t) => t.slug === 'classroom-praise');
  const lesson = LESSONS.find((l) => l.topicSlug === 'classroom-praise');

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

  const celebrateWord = (word: string) => {
    speak(word);
    setCelebratingWord(word);
    setTimeout(() => setCelebratingWord(null), 1500);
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
      case 'practice':
        return <MessageCircle className="w-6 h-6" />;
      default:
        return <Star className="w-6 h-6" />;
    }
  };

  const getSectionColors = (type: string) => {
    switch (type) {
      case 'practice':
        return {
          border: 'border-purple-400',
          header: 'bg-gradient-to-r from-purple-100 to-pink-100',
          icon: 'bg-purple-500 text-white'
        };
      default:
        return {
          border: 'border-yellow-400',
          header: 'bg-gradient-to-r from-yellow-100 to-orange-100',
          icon: 'bg-yellow-500 text-white'
        };
    }
  };

  // LESSON MODE
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-yellow-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Celebration Overlay */}
          {celebratingWord && (
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <div className="text-4xl sm:text-6xl font-extrabold text-white bg-gradient-to-r from-yellow-400 to-orange-500 px-8 sm:px-12 py-6 sm:py-8 rounded-3xl shadow-2xl animate-bounce">
                {celebratingWord} 🎉
              </div>
            </div>
          )}

          {/* Back Button */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-6 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Topics
          </Link>

          {/* Header */}
          <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">⭐</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              Classroom Praise
            </h1>
            <p className="text-yellow-100 text-xl">Pujian di Kelas</p>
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

          {/* Interactive Praise Cards */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-yellow-200 mb-8">
            <h3 className="text-xl font-bold text-yellow-800 mb-4 flex items-center gap-2">
              <Sparkles className="w-6 h-6" />
              Click to Celebrate!
            </h3>
            <p className="text-gray-600 mb-4 text-center">
              Click any praise word to hear it and see a celebration!
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {PRAISE_CARDS.map((praise, idx) => (
                <button
                  key={idx}
                  onClick={() => celebrateWord(praise.indonesian)}
                  className={`bg-gradient-to-br ${praise.color} text-white rounded-2xl p-4 text-center transition transform hover:scale-110 shadow-lg hover:shadow-xl`}
                >
                  <div className="text-4xl mb-2">{praise.emoji}</div>
                  <div className="font-bold text-lg">{praise.indonesian}</div>
                  <div className="text-sm opacity-90">{praise.english}</div>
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
                      {section.type === 'practice' ? (
                        /* Practice Dialogue */
                        <div className="space-y-4">
                          <p className="text-center text-gray-600 mb-4">
                            Practice using praise words in the classroom!
                          </p>
                          <div className="space-y-3">
                            {section.content.map((line, idx) => (
                              <div 
                                key={idx}
                                className={`flex gap-4 ${idx % 2 === 0 ? 'justify-start' : 'justify-end'}`}
                              >
                                <div className={`max-w-xs sm:max-w-sm rounded-2xl p-4 ${
                                  idx % 2 === 0 
                                    ? 'bg-yellow-100 rounded-tl-none' 
                                    : 'bg-blue-100 rounded-tr-none'
                                }`}>
                                  <div className="flex items-center gap-2 mb-1">
                                    <span className="text-2xl">{idx % 2 === 0 ? '👩‍🏫' : '👧'}</span>
                                    <span className="text-xs text-gray-500">
                                      {idx % 2 === 0 ? 'Teacher' : 'Student'}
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
                        /* Vocabulary Table */
                        <div className="overflow-hidden rounded-xl border border-gray-200">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-yellow-100">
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
                                  } hover:bg-yellow-50 transition`}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <button
                                        onClick={() => speak(item.indonesian)}
                                        className="p-2 bg-yellow-100 hover:bg-yellow-200 rounded-full transition"
                                      >
                                        <Volume2 className="w-4 h-4 text-yellow-600" />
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

          {/* Responding to Praise */}
          <div className="mt-8 bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-6 border-2 border-green-200">
            <h3 className="text-lg font-bold text-green-800 mb-4 flex items-center gap-2">
              💬 How to Respond to Praise
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <button
                onClick={() => speak("Terima kasih, Bu")}
                className="bg-white rounded-xl p-4 border-2 border-green-200 hover:bg-green-50 transition text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Volume2 className="w-5 h-5 text-green-600" />
                  <span className="font-bold text-green-800">Terima kasih, Bu.</span>
                </div>
                <p className="text-gray-500 text-sm">Thank you, Miss/Mrs.</p>
              </button>
              <button
                onClick={() => speak("Terima kasih, Pak")}
                className="bg-white rounded-xl p-4 border-2 border-green-200 hover:bg-green-50 transition text-left"
              >
                <div className="flex items-center gap-2 mb-2">
                  <Volume2 className="w-5 h-5 text-green-600" />
                  <span className="font-bold text-green-800">Terima kasih, Pak.</span>
                </div>
                <p className="text-gray-500 text-sm">Thank you, Sir/Mr.</p>
              </button>
            </div>
          </div>

          {/* Teacher Tip */}
          <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6 border-2 border-blue-200">
            <h3 className="text-lg font-bold text-blue-800 mb-2 flex items-center gap-2">
              👩‍🏫 Teacher Tip
            </h3>
            <p className="text-gray-700">
              Use these praise words often in class! Students love hearing <strong>"Bagus sekali!"</strong> when they do well. 
              Try saying <strong>"Luar biasa!"</strong> for extra special work!
            </p>
          </div>

          {/* Quick Reference Poster */}
          <div className="mt-6 bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              📋 Quick Reference Poster
            </h3>
            <p className="text-gray-600 mb-4 text-sm">
              Print this out and put it on your classroom wall!
            </p>
            <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl p-6 border-2 border-yellow-300">
              <h4 className="text-center text-2xl font-extrabold text-yellow-800 mb-4">
                ⭐ Pujian / Praise ⭐
              </h4>
              <div className="grid grid-cols-2 gap-3">
                {PRAISE_CARDS.slice(0, 6).map((praise, idx) => (
                  <div key={idx} className="bg-white rounded-lg p-3 text-center shadow">
                    <div className="text-2xl">{praise.emoji}</div>
                    <div className="font-bold text-gray-800">{praise.indonesian}</div>
                    <div className="text-xs text-gray-500">{praise.english}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4 text-lg">Ready to test your knowledge?</p>
            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
              ⭐ Classroom Praise Flashcards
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
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
              ⭐ Classroom Praise Quiz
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