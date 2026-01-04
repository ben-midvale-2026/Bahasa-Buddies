import React from 'react';
import Link from 'next/link';
import { TOPICS } from '@/lib/data';
import { Gamepad2, Zap, Clock, Star } from 'lucide-react';

export default function GamesPage() {
  return (
    <main className="py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            Game Zone!
          </h1>
          <p className="text-xl text-gray-500">
            Test your Indonesian skills with fun games!
          </p>
        </div>

        {/* Game Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-3xl p-8 text-white text-center hover:shadow-2xl transition transform hover:scale-105">
            <Zap className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Quick Quiz</h2>
            <p className="text-green-100 mb-4">Answer as fast as you can!</p>
            <Link
              href="/games/quick-quiz"
              className="inline-block bg-white text-green-600 px-6 py-2 rounded-full font-bold hover:bg-green-50 transition"
            >
              Play Now
            </Link>
          </div>

          <div className="bg-gradient-to-br from-blue-400 to-indigo-500 rounded-3xl p-8 text-white text-center hover:shadow-2xl transition transform hover:scale-105">
            <Clock className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Time Challenge</h2>
            <p className="text-blue-100 mb-4">Beat the clock!</p>
            <span className="inline-block bg-white/20 text-white px-6 py-2 rounded-full font-bold">
              Coming Soon
            </span>
          </div>

          <div className="bg-gradient-to-br from-purple-400 to-pink-500 rounded-3xl p-8 text-white text-center hover:shadow-2xl transition transform hover:scale-105">
            <Star className="w-16 h-16 mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2">Match Game</h2>
            <p className="text-purple-100 mb-4">Match Indonesian to English!</p>
            <span className="inline-block bg-white/20 text-white px-6 py-2 rounded-full font-bold">
              Coming Soon
            </span>
          </div>
        </div>

        {/* Topic Quizzes */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
            Or choose a topic to quiz:
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TOPICS.map((topic) => (
              <Link
                key={topic.id}
                href={`/learn/${topic.slug}`}
                className={`${topic.bgColor} rounded-2xl p-6 text-center hover:shadow-xl transition transform hover:scale-105`}
              >
                <div className="text-4xl mb-2">{topic.icon}</div>
                <h3 className={`font-bold ${topic.color}`}>{topic.title}</h3>
                <p className="text-gray-500 text-sm">{topic.words.length} words</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}