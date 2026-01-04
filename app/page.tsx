import React from 'react';
import Link from 'next/link';
import TopicCard from '@/components/TopicCard';
import { TOPICS, PHRASES } from '@/lib/data';
import { Sparkles, BookOpen, Gamepad2, Trophy, ArrowRight, Volume2 } from 'lucide-react';

export default function HomePage() {
  return (
    <main>
            {/* Hero Section */}
      <section className="py-16 px-4 bg-gradient-to-br from-red-50 via-white to-red-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center gap-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full font-bold text-sm mb-6">
                <Sparkles className="w-4 h-4" />
                For Primary School Students
              </div>
              
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
                Learn 
                <span className="text-red-500"> Indonesian </span>
                the Fun Way! 🎉
              </h1>
              
              <p className="text-xl text-gray-600 mb-8">
                Join thousands of Australian kids learning Bahasa Indonesia with 
                games, flashcards, and fun activities!
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/learn"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg hover:shadow-xl transition transform hover:scale-105"
                >
                  Start Learning
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/games"
                  className="inline-flex items-center gap-2 bg-white text-gray-700 px-8 py-4 rounded-full font-bold text-lg border-2 border-gray-200 hover:border-purple-400 hover:text-purple-600 transition"
                >
                  <Gamepad2 className="w-5 h-5" />
                  Play Games
                </Link>
              </div>

              {/* Stats */}
              <div className="flex gap-8 mt-12">
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-red-500">20+</div>
                  <div className="text-gray-500 font-medium">Topics</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-orange-500">150+</div>
                  <div className="text-gray-500 font-medium">Words</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-extrabold text-yellow-500">4</div>
                  <div className="text-gray-500 font-medium">Year Levels</div>
                </div>
              </div>
            </div>

            {/* Right - Mascot/Image Area */}
            <div className="relative">
              <div className="bg-gradient-to-br from-red-400 to-orange-400 rounded-[3rem] p-8 shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
                <div className="bg-white rounded-[2rem] p-8 transform -rotate-3">
                  <div className="text-center">
                    <div className="text-[120px] mb-4">🦎</div>
                    <h2 className="text-3xl font-extrabold text-gray-800 mb-2">
                      Selamat Datang!
                    </h2>
                    <p className="text-gray-500 text-lg">Welcome!</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 bg-yellow-400 text-yellow-900 px-4 py-2 rounded-full font-bold text-lg shadow-lg animate-bounce">
                Halo! 👋
              </div>
              <div className="absolute -bottom-4 -right-4 bg-green-400 text-green-900 px-4 py-2 rounded-full font-bold text-lg shadow-lg animate-bounce delay-100">
                Ayo belajar!
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
              How to Learn 📚
            </h2>
            <p className="text-xl text-gray-500">Three easy steps to become a Bahasa superstar!</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: BookOpen, title: "1. Learn Words", desc: "Flip through flashcards and hear how to say each word!", color: "bg-blue-100 text-blue-600" },
              { icon: Gamepad2, title: "2. Play Games", desc: "Test your knowledge with fun quizzes and matching games!", color: "bg-purple-100 text-purple-600" },
              { icon: Trophy, title: "3. Earn Stars", desc: "Collect stars and track your progress as you learn!", color: "bg-yellow-100 text-yellow-600" },
            ].map((step, i) => (
              <div key={i} className="text-center p-8 rounded-3xl bg-gray-50 hover:shadow-xl transition transform hover:-translate-y-2">
                <div className={`w-20 h-20 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                  <step.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-3">{step.title}</h3>
                <p className="text-gray-500">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="py-16 px-4 bg-gradient-to-b from-white to-sky-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-extrabold text-gray-800 mb-4">
              Choose a Topic 🎯
            </h2>
            <p className="text-xl text-gray-500">What do you want to learn today?</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TOPICS.map((topic) => (
              <TopicCard key={topic.id} topic={topic} progress={Math.floor(Math.random() * 100)} />
            ))}
          </div>
        </div>
      </section>

      {/* Fun Phrase Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-purple-500 to-pink-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold text-white mb-8">
            Phrase of the Day! 🌟
          </h2>
          
          <div className="bg-white rounded-3xl p-8 shadow-2xl">
            <div className="text-5xl font-extrabold text-purple-600 mb-4">
              Apa kabar?
            </div>
            <div className="text-2xl text-gray-600 mb-4">
              How are you?
            </div>
            <div className="text-gray-400 text-lg mb-6">
              /a-pa ka-bar/
            </div>
            <button className="bg-purple-100 hover:bg-purple-200 text-purple-600 px-6 py-3 rounded-full font-bold inline-flex items-center gap-2 transition">
              <Volume2 className="w-5 h-5" />
              Listen
            </button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-red-500 to-orange-500">
        <div className="max-w-4xl mx-auto text-center">
          <div className="text-6xl mb-6">🚀</div>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
            Ready to Start Learning?
          </h2>
          <p className="text-xl text-white/80 mb-8">
            Join the adventure and become a Bahasa Indonesia superstar!
          </p>
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 bg-white text-red-600 px-10 py-5 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition transform hover:scale-105"
          >
            Let's Go!
            <ArrowRight className="w-6 h-6" />
          </Link>
        </div>
      </section>
    </main>
  );
}