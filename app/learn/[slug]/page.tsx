"use client";

import React, { useState, use } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2 } from 'lucide-react';
import { TOPICS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

interface Props {
  params: Promise<{ slug: string }>;
}

export default function TopicPage({ params }: Props) {
  const { slug } = use(params);
  
  const [mode, setMode] = useState<'menu' | 'flashcards' | 'quiz'>('menu');
  const [currentCard, setCurrentCard] = useState(0);
  
  const topic = TOPICS.find((t) => t.slug === slug);

  if (!topic) {
    return (
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🤔</div>
        <h1 className="text-2xl font-bold">Topic not found!</h1>
        <Link href="/learn" className="text-blue-500 hover:underline mt-4 block">
          Go back to topics
        </Link>
      </div>
    );
  }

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

  // Menu Mode
  if (mode === 'menu') {
    return (
      <main className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Topics
          </Link>

          <div className={`${topic.bgColor} rounded-3xl p-8 text-center mb-8`}>
            <div className="text-8xl mb-4">{topic.icon}</div>
            <h1 className={`text-4xl font-extrabold ${topic.color} mb-2`}>
              {topic.title}
            </h1>
            <p className="text-gray-600 text-xl">{topic.titleIndo}</p>
            <p className="text-gray-500 mt-2">{topic.words.length} words to learn!</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={() => setMode('flashcards')}
              className="bg-gradient-to-br from-blue-400 to-blue-600 text-white p-8 rounded-3xl text-center hover:shadow-2xl transition transform hover:scale-105"
            >
              <BookOpen className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Flashcards</h2>
              <p className="text-blue-100">Learn the words with flip cards</p>
            </button>

            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-br from-purple-400 to-purple-600 text-white p-8 rounded-3xl text-center hover:shadow-2xl transition transform hover:scale-105"
            >
              <Gamepad2 className="w-16 h-16 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-2">Quiz Time!</h2>
              <p className="text-purple-100">Test what you've learned</p>
            </button>
          </div>

          <div className="mt-12">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Words in this topic:</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {topic.words.map((word) => (
                <div key={word.id} className="bg-white rounded-xl p-4 text-center shadow-sm">
                  <div className="text-3xl mb-2">{word.image}</div>
                  <div className="font-bold text-gray-800">{word.indonesian}</div>
                  <div className="text-gray-500 text-sm">{word.english}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    );
  }

  // Flashcard Mode
  if (mode === 'flashcards') {
    return (
      <main className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => {
              setMode('menu');
              setCurrentCard(0);
            }}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to {topic.title}
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              {topic.icon} {topic.title} Flashcards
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
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition transform hover:scale-105"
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
      <main className="py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => setMode('menu')}
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-8"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to {topic.title}
          </button>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-800">
              {topic.icon} {topic.title} Quiz
            </h1>
          </div>

          <Quiz words={topic.words} onComplete={handleQuizComplete} />
        </div>
      </main>
    );
  }

  return null;
}