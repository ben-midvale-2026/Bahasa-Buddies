"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, Music, Volume2, ChevronDown, ChevronUp, MessageCircle, Hand } from 'lucide-react';
import { TOPICS, LESSONS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

export default function MyNamePage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3, 4]);
  
  const topic = TOPICS.find((t) => t.slug === 'my-name');
  const lesson = LESSONS.find((l) => l.topicSlug === 'my-name');

  if (!topic || !lesson) {
    return <div>Content not found</div>;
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

  // Get section icon based on type
  const getSectionIcon = (type: string, id: number) => {
    switch (type) {
      case 'song':
        return <Music className="w-6 h-6" />;
      case 'practice':
        return <MessageCircle className="w-6 h-6" />;
      case 'activity':
        return <Hand className="w-6 h-6" />;
      default:
        return id;
    }
  };

  // Get section colors based on type
  const getSectionColors = (type: string) => {
    switch (type) {
      case 'song':
        return {
          border: 'border-yellow-400',
          header: 'bg-gradient-to-r from-yellow-100 to-orange-100',
          icon: 'bg-yellow-400 text-yellow-900'
        };
      case 'practice':
        return {
          border: 'border-green-400',
          header: 'bg-gradient-to-r from-green-100 to-emerald-100',
          icon: 'bg-green-500 text-white'
        };
      case 'activity':
        return {
          border: 'border-purple-400',
          header: 'bg-gradient-to-r from-purple-100 to-pink-100',
          icon: 'bg-purple-500 text-white'
        };
      default:
        return {
          border: 'border-cyan-200',
          header: 'bg-gradient-to-r from-cyan-100 to-cyan-50',
          icon: 'bg-cyan-500 text-white'
        };
    }
  };

  // Lesson Mode - Main Content
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-cyan-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-6"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Topics
          </Link>

          {/* Header */}
          <div className="bg-gradient-to-r from-cyan-400 to-cyan-600 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">👋</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              My Name Is...
            </h1>
            <p className="text-cyan-100 text-xl">Nama Saya...</p>
          </div>

          {/* Mode Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMode('flashcards')}
              className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105"
            >
              <BookOpen className="w-6 h-6" />
              Practice Flashcards
            </button>
            <button
              onClick={() => setMode('quiz')}
              className="flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105"
            >
              <Gamepad2 className="w-6 h-6" />
              Take Quiz
            </button>
          </div>

          {/* Key Phrases Box */}
          <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-cyan-200 mb-8">
            <h3 className="text-xl font-bold text-cyan-800 mb-4 flex items-center gap-2">
              <span className="text-2xl">💬</span> Key Phrases
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-cyan-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={() => speak("Siapa nama kamu?")}
                    className="p-2 bg-cyan-200 hover:bg-cyan-300 rounded-full transition"
                  >
                    <Volume2 className="w-4 h-4 text-cyan-700" />
                  </button>
                  <span className="font-bold text-cyan-800">Siapa nama kamu?</span>
                </div>
                <p className="text-gray-600 text-sm ml-10">What's your name?</p>
              </div>
              <div className="bg-cyan-50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <button
                    onClick={() => speak("Nama saya")}
                    className="p-2 bg-cyan-200 hover:bg-cyan-300 rounded-full transition"
                  >
                    <Volume2 className="w-4 h-4 text-cyan-700" />
                  </button>
                  <span className="font-bold text-cyan-800">Nama saya ...</span>
                </div>
                <p className="text-gray-600 text-sm ml-10">My name is ...</p>
              </div>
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
                    className={`w-full p-6 flex items-center justify-between ${colors.header}`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${colors.icon}`}>
                        {getSectionIcon(section.type, section.id)}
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
                      {section.type === 'song' ? (
                        /* Song Layout with Video Placeholder */
                        <div className="space-y-6">
                          {/* Video placeholder - add YouTube link when available */}
                          <div className="bg-yellow-50 rounded-xl p-4 text-center">
                            <p className="text-yellow-700">
                              🎵 Sing along with the lyrics below!
                            </p>
                          </div>

                          {/* Lyrics Side by Side */}
                          <div className="grid md:grid-cols-2 gap-8">
                            <div className="bg-yellow-50 rounded-xl p-6">
                              <h3 className="font-bold text-yellow-800 mb-4 flex items-center gap-2">
                                <span className="text-2xl">🇮🇩</span> Bahasa Indonesia
                              </h3>
                              <div className="space-y-2">
                                {section.content.map((line, idx) => (
                                  <div key={idx} className="flex items-center gap-2">
                                    {line.indonesian ? (
                                      <>
                                        <button
                                          onClick={() => speak(line.indonesian)}
                                          className="p-1 hover:bg-yellow-200 rounded-full transition flex-shrink-0"
                                        >
                                          <Volume2 className="w-4 h-4 text-yellow-600" />
                                        </button>
                                        <p className="text-gray-800">
                                          {line.indonesian}
                                        </p>
                                      </>
                                    ) : (
                                      <div className="h-4"></div>
                                    )}
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="bg-blue-50 rounded-xl p-6">
                              <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2">
                                <span className="text-2xl">🇦🇺</span> English
                              </h3>
                              <div className="space-y-2">
                                {section.content.map((line, idx) => (
                                  <p key={idx} className={`text-gray-600 ${line.english ? '' : 'h-4'}`}>
                                    {line.english}
                                  </p>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : section.type === 'practice' ? (
                        /* Practice Section - Interactive */
                        <div className="space-y-6">
                          <div className="bg-green-50 rounded-xl p-6 text-center">
                            <h3 className="text-xl font-bold text-green-800 mb-2">✏️ Practice Time!</h3>
                            <p className="text-green-700">
                              Practice introducing yourself. Say your own name!
                            </p>
                          </div>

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
                        </div>
                      ) : section.type === 'activity' ? (
                        /* Activity Section - Finger Puppet */
                        <div className="space-y-6">
                          <div className="bg-purple-50 rounded-xl p-6 text-center">
                            <div className="text-6xl mb-4">🖐️</div>
                            <h3 className="text-xl font-bold text-purple-800 mb-2">Finger Puppet Activity!</h3>
                            <p className="text-purple-700">
                              Make finger puppets and practice the conversation with a partner!
                            </p>
                          </div>

                          {/* Activity Instructions */}
                          <div className="bg-white rounded-xl p-6 border-2 border-purple-200">
                            <h4 className="font-bold text-purple-800 mb-4">📝 Instructions:</h4>
                            <ol className="list-decimal list-inside space-y-2 text-gray-700">
                              <li>Draw a face on your finger or make a simple finger puppet</li>
                              <li>Give your puppet an Indonesian name</li>
                              <li>Practice the dialogue below with a partner</li>
                              <li>Take turns asking and answering!</li>
                            </ol>
                          </div>

                          <div className="overflow-hidden rounded-xl border border-gray-200">
                            <table className="w-full">
                              <thead>
                                <tr className="bg-purple-100">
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
                                    } hover:bg-purple-50 transition`}
                                  >
                                    <td className="p-4">
                                      <div className="flex items-center gap-3">
                                        <button
                                          onClick={() => speak(item.indonesian)}
                                          className="p-2 bg-purple-100 hover:bg-purple-200 rounded-full transition"
                                        >
                                          <Volume2 className="w-4 h-4 text-purple-600" />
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
                        </div>
                      ) : (
                        /* Default Vocabulary Table Layout */
                        <div className="overflow-hidden rounded-xl border border-gray-200">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-gray-100">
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
                                  } hover:bg-cyan-50 transition`}
                                >
                                  <td className="p-4">
                                    <div className="flex items-center gap-3">
                                      <button
                                        onClick={() => speak(item.indonesian)}
                                        className="p-2 bg-cyan-100 hover:bg-cyan-200 rounded-full transition"
                                      >
                                        <Volume2 className="w-4 h-4 text-cyan-600" />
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
            <p className="text-gray-500 mb-4">Ready to test your knowledge?</p>
            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition transform hover:scale-105"
            >
              Take the Quiz! 🎮
            </button>
          </div>
        </div>
      </main>
    );
  }

  // Flashcard Mode
  if (mode === 'flashcards') {
    return (
      <main className="py-12 px-4 bg-gradient-to-b from-blue-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => {
              setMode('lesson');
              setCurrentCard(0);
            }}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lesson
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              👋 My Name Is... Flashcards
            </h1>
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
                className="bg-gradient-to-r from-purple-500 to-cyan-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition transform hover:scale-105"
              >
                Ready for the Quiz? 🎮
              </button>
            </div>
          )}
        </div>
      </main>
    );
  }

  // Quiz Mode
  if (mode === 'quiz') {
    return (
      <main className="py-12 px-4 bg-gradient-to-b from-purple-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setMode('lesson')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Lesson
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              👋 My Name Is... Quiz
            </h1>
          </div>

          <Quiz words={topic.words} onComplete={handleQuizComplete} />
        </div>
      </main>
    );
  }

  return null;
}