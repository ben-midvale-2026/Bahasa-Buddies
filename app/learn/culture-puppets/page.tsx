"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, ChevronDown, ChevronUp, Drama, Hand, Info, Scissors, Sparkles, Video } from 'lucide-react';
import { TOPICS, LESSONS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

export default function CulturePage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3]);
  const [showVideo, setShowVideo] = useState(false);
  
  const topic = TOPICS.find((t) => t.slug === 'culture-puppets');
  const lesson = LESSONS.find((l) => l.topicSlug === 'culture-puppets');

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

  const getSectionIcon = (id: number) => {
    switch (id) {
      case 1:
        return <Drama className="w-6 h-6" />;
      case 2:
        return <Scissors className="w-6 h-6" />;
      case 3:
        return <Hand className="w-6 h-6" />;
      default:
        return <Info className="w-6 h-6" />;
    }
  };

  // LESSON MODE
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-amber-50 to-white min-h-screen">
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
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">🎭</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              Culture & Puppets
            </h1>
            <p className="text-amber-100 text-xl">Wayang & Budaya</p>
          </div>

          {/* Mode Buttons */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => setMode('flashcards')}
              className="flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg"
            >
              <BookOpen className="w-6 h-6" />
              Practice Vocabulary
            </button>
            <button
              onClick={() => setMode('quiz')}
              className="flex items-center justify-center gap-2 bg-purple-500 hover:bg-purple-600 text-white p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg"
            >
              <Gamepad2 className="w-6 h-6" />
              Take Quiz
            </button>
          </div>

          {/* Lesson Sections */}
          <div className="space-y-6">
            {lesson.sections.map((section) => (
              <div 
                key={section.id} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden border-2 border-amber-200"
              >
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className="w-full p-6 flex items-center justify-between bg-gradient-to-r from-amber-100 to-orange-50 transition hover:brightness-95"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow bg-amber-500 text-white">
                      {getSectionIcon(section.id)}
                    </div>
                    <div className="text-left">
                      <h2 className="text-xl font-extrabold text-gray-800">
                        {section.title}
                      </h2>
                      <p className="text-gray-500">
                        {section.titleEnglish}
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
                    {section.id === 1 ? (
                      /* Wayang Section with Video */
                      <div className="space-y-6">
                        
                        {/* Video Toggle */}
                        <div className="text-center">
                          <button
                            onClick={() => setShowVideo(!showVideo)}
                            className={`inline-flex items-center gap-2 px-6 py-3 rounded-full font-bold transition transform hover:scale-105 shadow-md ${
                              showVideo 
                                ? 'bg-amber-600 text-white' 
                                : 'bg-amber-100 text-amber-800 hover:bg-amber-200'
                            }`}
                          >
                            <Video className="w-5 h-5" />
                            {showVideo ? 'Hide Video' : 'Watch Video'}
                          </button>
                        </div>

                        {/* Collapsible Video Player */}
                        {showVideo ? (
                          <div className="bg-amber-900 rounded-xl p-4 animate-fadeIn">
                            <h3 className="font-bold text-amber-100 mb-4 flex items-center gap-2 text-lg">
                              <span className="text-2xl">🎬</span> Wayang Kulit Performance
                            </h3>
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                              <iframe
                                src="https://www.youtube.com/embed/pfydro4X2t0?rel=0" 
                                title="Wayang Kulit Performance"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="absolute inset-0 w-full h-full"
                              />
                            </div>
                            <div className="mt-4 text-center">
                              <a
                                href="https://www.youtube.com/watch?v=pfydro4X2t0"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full font-bold transition transform hover:scale-105 text-sm"
                              >
                                Open in YouTube
                              </a>
                            </div>
                          </div>
                        ) : (
                          /* Image Placeholder when video is hidden */
                          <div 
                            className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg border-4 border-amber-900 cursor-pointer group"
                            onClick={() => setShowVideo(true)}
                          >
                            <img 
                              src="https://upload.wikimedia.org/wikipedia/commons/8/86/Wayang_Pandawa_Lima.jpg" 
                              alt="Wayang Kulit Puppets"
                              className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition"
                            />
                            <div className="absolute inset-0 flex items-center justify-center">
                              <div className="bg-white/20 backdrop-blur-sm p-4 rounded-full group-hover:scale-110 transition">
                                <Video className="w-12 h-12 text-white fill-white" />
                              </div>
                            </div>
                            <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-4 text-white">
                              <p className="font-bold text-lg">Wayang Kulit (Shadow Puppets)</p>
                              <p className="text-sm text-gray-300">Click to watch video</p>
                            </div>
                          </div>
                        )}

                        <div className="bg-amber-50 rounded-xl p-6 border border-amber-200">
                          <h3 className="font-bold text-amber-900 mb-2 text-lg">Did you know?</h3>
                          <ul className="space-y-2 text-gray-700">
                            <li>• <strong>Wayang</strong> means "shadow".</li>
                            <li>• The puppets are made from leather (<strong>kulit</strong>).</li>
                            <li>• The <strong>Dalang</strong> (puppeteer) moves all the puppets and does all the voices!</li>
                            <li>• The stories are often about heroes like the <strong>Pandawa</strong> brothers.</li>
                          </ul>
                        </div>
                      </div>
                    ) : section.id === 2 ? (
                      /* Activity Section */
                      <div className="space-y-6">
                        <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200 text-center">
                          <h3 className="text-xl font-bold text-blue-800 mb-2">✂️ Let's Make a Puppet!</h3>
                          <p className="text-blue-700">
                            Create your own Wayang character to perform a play.
                          </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                            <h4 className="font-bold text-gray-800 mb-3 border-b pb-2">What you need:</h4>
                            <ul className="space-y-2 text-gray-600">
                              <li className="flex items-center gap-2">📄 Cardboard or thick paper</li>
                              <li className="flex items-center gap-2">🖍️ Coloring pencils/markers</li>
                              <li className="flex items-center gap-2">🥢 Sticks or straws</li>
                              <li className="flex items-center gap-2">🖇️ Split pins or tape</li>
                            </ul>
                          </div>
                          
                          <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
                            <h4 className="font-bold text-gray-800 mb-3 border-b pb-2">Steps:</h4>
                            <ol className="list-decimal list-inside space-y-2 text-gray-600">
                              <li>Draw a character (hero or monster).</li>
                              <li>Color it in brightly.</li>
                              <li>Cut it out carefully.</li>
                              <li>Attach sticks to the hands.</li>
                              <li>Use a light to make shadows!</li>
                            </ol>
                          </div>
                        </div>
                      </div>
                    ) : section.id === 3 ? (
                      /* Manners Section */
                      <div className="space-y-6">
                        <p className="text-center text-gray-600 mb-4">
                          In Indonesia, body language is very important!
                        </p>

                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Pointing */}
                          <div className="bg-white rounded-xl p-6 shadow-md border-t-4 border-green-500">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-bold text-gray-800 text-lg">👉 Pointing</h4>
                              <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full font-bold">Important</span>
                            </div>
                            <div className="flex gap-4 items-center">
                              <div className="text-4xl">👍</div>
                              <p className="text-gray-600 text-sm">
                                Always use your <strong>thumb</strong> to point at things or people. Using your index finger is considered rude!
                              </p>
                            </div>
                          </div>

                          {/* Right Hand */}
                          <div className="bg-white rounded-xl p-6 shadow-md border-t-4 border-blue-500">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-bold text-gray-800 text-lg">✋ Right Hand</h4>
                              <span className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full font-bold">Rule</span>
                            </div>
                            <div className="flex gap-4 items-center">
                              <div className="text-4xl">🤝</div>
                              <p className="text-gray-600 text-sm">
                                Always use your <strong>right hand</strong> to eat, give, or receive things. The left hand is for the toilet!
                              </p>
                            </div>
                          </div>

                          {/* Greetings */}
                          <div className="bg-white rounded-xl p-6 shadow-md border-t-4 border-purple-500">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-bold text-gray-800 text-lg">🙏 Salam</h4>
                              <span className="bg-purple-100 text-purple-700 text-xs px-2 py-1 rounded-full font-bold">Greeting</span>
                            </div>
                            <div className="flex gap-4 items-center">
                              <div className="text-4xl">❤️</div>
                              <p className="text-gray-600 text-sm">
                                After shaking hands, people often touch their <strong>chest</strong> (heart) to show sincerity and respect.
                              </p>
                            </div>
                          </div>

                          {/* Head */}
                          <div className="bg-white rounded-xl p-6 shadow-md border-t-4 border-red-500">
                            <div className="flex justify-between items-start mb-4">
                              <h4 className="font-bold text-gray-800 text-lg">💆 Head</h4>
                              <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full font-bold">Don't touch</span>
                            </div>
                            <div className="flex gap-4 items-center">
                              <div className="text-4xl">🚫</div>
                              <p className="text-gray-600 text-sm">
                                The head is sacred. <strong>Never touch</strong> someone's head, even a child's!
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="mt-12 text-center">
            <p className="text-gray-500 mb-4 text-lg">Ready to test your knowledge?</p>
            <button
              onClick={() => setMode('quiz')}
              className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
              🎭 Culture Flashcards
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
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-10 py-5 rounded-full font-bold text-xl shadow-xl transition transform hover:scale-105"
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
              🎭 Culture Quiz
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