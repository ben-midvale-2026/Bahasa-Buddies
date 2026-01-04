"use client";

import React, { useState } from 'react';
import TopicCard from '@/components/TopicCard';
import { TOPICS } from '@/lib/data';
import { GraduationCap } from 'lucide-react';

export default function LearnPage() {
  const [selectedYear, setSelectedYear] = useState<number>(3);

  // Filter topics based on the selected year
  const filteredTopics = TOPICS.filter(topic => topic.level === selectedYear);

  return (
    <main className="py-12 px-4 bg-gradient-to-b from-sky-50 to-white min-h-screen">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4">📚</div>
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            Choose Your Year Level!
          </h1>
          <p className="text-xl text-gray-500">
            Select your year to see your topics.
          </p>
        </div>

        {/* Year Level Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {[3, 4, 5, 6].map((year) => (
            <button
              key={year}
              onClick={() => setSelectedYear(year)}
              className={`px-8 py-4 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 shadow-md flex items-center gap-2 ${
                selectedYear === year
                  ? 'bg-blue-600 text-white scale-110 shadow-xl'
                  : 'bg-white text-gray-600 hover:bg-blue-50'
              }`}
            >
              <GraduationCap className="w-6 h-6" />
              Year {year}
            </button>
          ))}
        </div>

        {/* Topics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fadeIn">
          {filteredTopics.length > 0 ? (
            filteredTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} progress={0} />
            ))
          ) : (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-400 text-lg">
                More Year {selectedYear} topics coming soon! 🚧
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}