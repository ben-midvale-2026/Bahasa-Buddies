"use client";

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, BookOpen, Gamepad2, Music, Volume2, ChevronDown, ChevronUp, MapPin, Play, Pause, RotateCcw, Video, Headphones, Clock } from 'lucide-react';
import { TOPICS, LESSONS } from '@/lib/data';
import Flashcard from '@/components/Flashcard';
import Quiz from '@/components/Quiz';

// Time of day information for greetings
const GREETING_TIMES: { [key: string]: { time: string; emoji: string; period: string } } = {
  "Hai!": { time: "Any time", emoji: "👋", period: "All day" },
  "Selamat pagi!": { time: "5:00 AM - 10:00 AM", emoji: "🌅", period: "Morning" },
  "Selamat siang!": { time: "10:00 AM - 3:00 PM", emoji: "☀️", period: "Midday" },
  "Selamat sore!": { time: "3:00 PM - 6:00 PM", emoji: "🌇", period: "Late Afternoon" },
  "Selamat malam!": { time: "6:00 PM - 5:00 AM", emoji: "🌙", period: "Evening/Night" },
  "Sampai jumpa!": { time: "Any time", emoji: "👋", period: "When leaving" },
};

export default function GreetingsPage() {
  const [mode, setMode] = useState<'lesson' | 'flashcards' | 'quiz'>('lesson');
  const [currentCard, setCurrentCard] = useState(0);
  const [expandedSections, setExpandedSections] = useState<number[]>([1, 2, 3]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showAudio, setShowAudio] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  
  const topic = TOPICS.find((t) => t.slug === 'greetings');
  const lesson = LESSONS.find((l) => l.topicSlug === 'greetings');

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

  // Audio controls
  const toggleAudio = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const restartAudio = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  // Get time info for a greeting
  const getTimeInfo = (indonesian: string) => {
    return GREETING_TIMES[indonesian] || { time: "", emoji: "💬", period: "" };
  };

  // Indonesia Map Component
  const IndonesiaMap = () => (
    <div className="bg-gradient-to-b from-sky-50 to-sky-100 rounded-2xl p-6">
      {/* Map Title */}
      <div className="text-center mb-6">
        <h3 className="text-2xl font-extrabold text-sky-800">🗺️ Peta Indonesia</h3>
        <p className="text-sky-600">Map of Indonesia</p>
      </div>

      {/* Map Image */}
      <div className="bg-white rounded-xl p-4 shadow-lg">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/5/52/Indonesia_map.png"
          alt="Map of Indonesia showing major islands"
          className="w-full h-auto rounded-lg"
        />
      </div>

      {/* Key Information */}
      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-4 shadow">
          <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-xl">🏝️</span> Major Islands
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• <strong>Sumatra</strong> - Sumatera</li>
            <li>• <strong>Java</strong> - Jawa</li>
            <li>• <strong>Kalimantan</strong> (Borneo)</li>
            <li>• <strong>Sulawesi</strong> (Celebes)</li>
            <li>• <strong>Papua</strong> (New Guinea)</li>
            <li>• <strong>Bali</strong></li>
          </ul>
        </div>

        <div className="bg-white rounded-xl p-4 shadow">
          <h4 className="font-bold text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-xl">⭐</span> Key Facts
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• <strong>Capital:</strong> Jakarta</li>
            <li>• <strong>Islands:</strong> 17,000+</li>
            <li>• <strong>Language:</strong> Bahasa Indonesia</li>
            <li>• <strong>Population:</strong> 270+ million</li>
            <li>• <strong>Currency:</strong> Rupiah (Rp)</li>
          </ul>
        </div>
      </div>

      {/* Fun Fact */}
      <div className="mt-6 bg-yellow-100 rounded-xl p-4 text-center border-2 border-yellow-300">
        <p className="text-gray-700">
          🌴 <strong>Fun Fact:</strong> Indonesia is the world's largest archipelago (island country) 
          and stretches across 5,000 km — that's wider than Australia!
        </p>
      </div>
    </div>
  );

  // LESSON MODE
  if (mode === 'lesson') {
    return (
      <main className="py-8 px-4 bg-gradient-to-b from-pink-50 to-white min-h-screen">
        <div className="max-w-4xl mx-auto">
          {/* Hidden Audio Element */}
          <audio 
            ref={audioRef}
            src="https://www.education.vic.gov.au/languagesonline/legacy/indonesian/audio/Selamat%20Pagi%20Bu.mp3"
            onEnded={handleAudioEnded}
          />

          {/* Back Button */}
          <Link
            href="/learn"
            className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-800 font-bold mb-6 transition"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Topics
          </Link>

          {/* Header */}
          <div className="bg-gradient-to-r from-pink-400 to-pink-600 rounded-3xl p-8 text-center mb-8 shadow-xl">
            <div className="text-7xl mb-4">👋</div>
            <h1 className="text-4xl font-extrabold text-white mb-2">
              Greetings
            </h1>
            <p className="text-pink-100 text-xl">Salam</p>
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

          {/* Lesson Sections */}
          <div className="space-y-6">
            {lesson.sections.map((section) => (
              <div 
                key={section.id} 
                className={`bg-white rounded-2xl shadow-lg overflow-hidden border-2 ${
                  section.type === 'song' 
                    ? 'border-yellow-400' 
                    : section.type === 'map'
                    ? 'border-sky-400'
                    : 'border-pink-200'
                }`}
              >
                {/* Section Header */}
                <button
                  onClick={() => toggleSection(section.id)}
                  className={`w-full p-6 flex items-center justify-between ${
                    section.type === 'song' 
                      ? 'bg-gradient-to-r from-yellow-100 to-orange-100' 
                      : section.type === 'map'
                      ? 'bg-gradient-to-r from-sky-100 to-blue-100'
                      : 'bg-gradient-to-r from-pink-100 to-pink-50'
                  } transition hover:brightness-95`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl shadow ${
                      section.type === 'song'
                        ? 'bg-yellow-400 text-yellow-900'
                        : section.type === 'map'
                        ? 'bg-sky-500 text-white'
                        : 'bg-pink-500 text-white'
                    }`}>
                      {section.type === 'song' ? (
                        <Music className="w-6 h-6" />
                      ) : section.type === 'map' ? (
                        <MapPin className="w-6 h-6" />
                      ) : (
                        section.id
                      )}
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
                    {section.type === 'map' ? (
                      /* Map Section */
                      <IndonesiaMap />
                    ) : section.type === 'song' ? (
                      /* Song Layout with Collapsible Audio and YouTube */
                      <div className="space-y-6">
                        
                        {/* Media Toggle Buttons */}
                        <div className="grid grid-cols-2 gap-4">
                          {/* YouTube Toggle Button */}
                          <button
                            onClick={() => setShowVideo(!showVideo)}
                            className={`flex items-center justify-center gap-3 p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg ${
                              showVideo 
                                ? 'bg-red-500 text-white' 
                                : 'bg-red-100 text-red-600 hover:bg-red-200'
                            }`}
                          >
                            <Video className="w-6 h-6" />
                            <span>{showVideo ? 'Hide Video' : 'Watch Video'}</span>
                            {showVideo ? (
                              <ChevronUp className="w-5 h-5" />
                            ) : (
                              <ChevronDown className="w-5 h-5" />
                            )}
                          </button>

                          {/* Audio Toggle Button */}
                          <button
                            onClick={() => setShowAudio(!showAudio)}
                            className={`flex items-center justify-center gap-3 p-4 rounded-2xl font-bold transition transform hover:scale-105 shadow-lg ${
                              showAudio 
                                ? 'bg-orange-500 text-white' 
                                : 'bg-orange-100 text-orange-600 hover:bg-orange-200'
                            }`}
                          >
                            <Headphones className="w-6 h-6" />
                            <span>{showAudio ? 'Hide Audio' : 'Listen to Audio'}</span>
                            {showAudio ? (
                              <ChevronUp className="w-5 h-5" />
                            ) : (
                              <ChevronDown className="w-5 h-5" />
                            )}
                          </button>
                        </div>

                        {/* Collapsible YouTube Video Section */}
                        {showVideo && (
                          <div className="bg-red-50 rounded-xl p-4 border-2 border-red-200 animate-fadeIn">
                            <h3 className="font-bold text-red-800 mb-4 flex items-center gap-2 text-lg">
                              <span className="text-2xl">🎬</span> Watch the Video
                            </h3>
                            <div className="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black">
                              <iframe
                                src="https://www.youtube.com/embed/fgMoI0N7ojY?rel=0"
                                title="Selamat Pagi Bu - Indonesian Greeting Song"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="absolute inset-0 w-full h-full"
                              />
                            </div>
                            <div className="mt-4 text-center">
                              <a
                                href="https://www.youtube.com/watch?v=fgMoI0N7ojY"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-full font-bold transition transform hover:scale-105"
                              >
                                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                                </svg>
                                Open in YouTube
                              </a>
                              <p className="text-xs text-red-400 mt-2">
                                If video doesn't play, click "Open in YouTube"
                              </p>
                            </div>
                          </div>
                        )}

                        {/* Collapsible Audio Player Section */}
                        {showAudio && (
                          <div className="space-y-4 animate-fadeIn">
                            {/* Custom Audio Player */}
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-400 rounded-2xl p-6 text-center shadow-lg">
                              <div className="text-5xl mb-4">🎵</div>
                              <h3 className="text-xl font-bold text-white mb-4">
                                Listen to the Song!
                              </h3>
                              
                              {/* Play Controls */}
                              <div className="flex justify-center gap-4 mb-4">
                                <button
                                  onClick={toggleAudio}
                                  className="bg-white hover:bg-gray-100 text-yellow-600 p-4 rounded-full font-bold transition transform hover:scale-110 shadow-lg"
                                >
                                  {isPlaying ? (
                                    <Pause className="w-8 h-8" />
                                  ) : (
                                    <Play className="w-8 h-8" />
                                  )}
                                </button>
                                <button
                                  onClick={restartAudio}
                                  className="bg-white/20 hover:bg-white/30 text-white p-4 rounded-full font-bold transition transform hover:scale-110"
                                >
                                  <RotateCcw className="w-8 h-8" />
                                </button>
                              </div>
                              
                              <p className="text-yellow-100 text-sm">
                                {isPlaying ? '🔊 Now playing...' : 'Click play to listen!'}
                              </p>
                            </div>

                            {/* Native Audio Player */}
                            <div className="bg-yellow-50 rounded-xl p-4 border-2 border-yellow-200">
                              <p className="text-yellow-800 font-medium mb-3 text-center">
                                Or use the audio player below:
                              </p>
                              <audio 
                                controls 
                                className="w-full"
                                src="https://www.education.vic.gov.au/languagesonline/legacy/indonesian/audio/Selamat%20Pagi%20Bu.mp3"
                              >
                                Your browser does not support the audio element.
                              </audio>
                            </div>
                          </div>
                        )}

                        {/* Lyrics Side by Side */}
                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
                            <h3 className="font-bold text-yellow-800 mb-4 flex items-center gap-2 text-lg">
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
                                      <p className="text-lg text-gray-800 italic">
                                        {line.indonesian}
                                      </p>
                                    </>
                                  ) : (
                                    <div className="h-6"></div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </div>
                          <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                            <h3 className="font-bold text-blue-800 mb-4 flex items-center gap-2 text-lg">
                              <span className="text-2xl">🇦🇺</span> English
                            </h3>
                            <div className="space-y-2">
                              {section.content.map((line, idx) => (
                                <p key={idx} className={`text-lg text-gray-600 ${line.english ? '' : 'h-6'}`}>
                                  {line.english}
                                </p>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Sing Along Tip */}
                        <div className="bg-green-50 rounded-xl p-4 text-center border-2 border-green-200">
                          <p className="text-green-700 font-medium">
                            🎤 <strong>Tip:</strong> Watch the video or play the audio and try to sing along with the lyrics above!
                          </p>
                        </div>
                      </div>
                    ) : (
                      /* Vocabulary Table Layout with Time of Day Column */
                      <div className="space-y-4">
                        {/* Time of Day Legend */}
                        <div className="bg-gradient-to-r from-pink-50 to-orange-50 rounded-xl p-4 border-2 border-pink-200">
                          <h4 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-pink-600" />
                            When to use each greeting:
                          </h4>
                          <div className="flex flex-wrap gap-3">
                            <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">
                              🌅 Pagi = Morning
                            </span>
                            <span className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm font-medium">
                              ☀️ Siang = Midday
                            </span>
                            <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-medium">
                              🌇 Sore = Late Afternoon
                            </span>
                            <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">
                              🌙 Malam = Evening/Night
                            </span>
                          </div>
                        </div>

                        {/* Vocabulary Table */}
                        <div className="overflow-x-auto rounded-xl border border-gray-200">
                          <table className="w-full">
                            <thead>
                              <tr className="bg-pink-100">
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
                                <th className="text-left p-4 font-bold text-gray-700">
                                  <span className="flex items-center gap-2">
                                    <Clock className="w-5 h-5" /> Time of Day
                                  </span>
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {section.content.map((item, idx) => {
                                const timeInfo = getTimeInfo(item.indonesian);
                                return (
                                  <tr 
                                    key={idx} 
                                    className={`border-t border-gray-100 ${
                                      idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                                    } hover:bg-pink-50 transition`}
                                  >
                                    <td className="p-4">
                                      <div className="flex items-center gap-3">
                                        <button
                                          onClick={() => speak(item.indonesian)}
                                          className="p-2 bg-pink-100 hover:bg-pink-200 rounded-full transition"
                                        >
                                          <Volume2 className="w-4 h-4 text-pink-600" />
                                        </button>
                                        <span className="font-bold text-gray-800 text-lg">
                                          {item.indonesian}
                                        </span>
                                      </div>
                                    </td>
                                    <td className="p-4 text-gray-600 text-lg">
                                      {item.english}
                                    </td>
                                    <td className="p-4">
                                      <div className="flex flex-col">
                                        <span className="flex items-center gap-2 font-medium text-gray-800">
                                          <span className="text-xl">{timeInfo.emoji}</span>
                                          {timeInfo.period}
                                        </span>
                                        <span className="text-sm text-gray-500">
                                          {timeInfo.time}
                                        </span>
                                      </div>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>

                        {/* Visual Time Chart */}
                        <div className="bg-white rounded-xl p-6 border-2 border-gray-200">
                          <h4 className="font-bold text-gray-800 mb-4 text-center">
                            🕐 Visual Time Guide
                          </h4>
                          <div className="relative h-16 bg-gradient-to-r from-indigo-900 via-yellow-400 via-orange-400 via-red-400 to-indigo-900 rounded-full overflow-hidden">
                            {/* Time markers */}
                            <div className="absolute inset-0 flex">
                              <div className="flex-1 flex items-center justify-center border-r border-white/30">
                                <span className="text-xs font-bold text-white bg-black/30 px-2 py-1 rounded">
                                  🌙 Malam
                                </span>
                              </div>
                              <div className="flex-1 flex items-center justify-center border-r border-white/30">
                                <span className="text-xs font-bold text-gray-800 bg-white/70 px-2 py-1 rounded">
                                  🌅 Pagi
                                </span>
                              </div>
                              <div className="flex-1 flex items-center justify-center border-r border-white/30">
                                <span className="text-xs font-bold text-gray-800 bg-white/70 px-2 py-1 rounded">
                                  ☀️ Siang
                                </span>
                              </div>
                              <div className="flex-1 flex items-center justify-center border-r border-white/30">
                                <span className="text-xs font-bold text-white bg-black/30 px-2 py-1 rounded">
                                  🌇 Sore
                                </span>
                              </div>
                              <div className="flex-1 flex items-center justify-center">
                                <span className="text-xs font-bold text-white bg-black/30 px-2 py-1 rounded">
                                  🌙 Malam
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex justify-between text-xs text-gray-500 mt-2 px-2">
                            <span>12 AM</span>
                            <span>5 AM</span>
                            <span>10 AM</span>
                            <span>3 PM</span>
                            <span>6 PM</span>
                            <span>12 AM</span>
                          </div>
                        </div>
                      </div>
                    )}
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
              👋 Greetings Flashcards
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
              👋 Greetings Quiz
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