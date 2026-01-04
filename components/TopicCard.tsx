import React from 'react';
import Link from 'next/link';
import { ArrowRight, Star } from 'lucide-react';
import { Topic } from '@/lib/data';

interface TopicCardProps {
  topic: Topic;
  progress?: number; // 0-100
}

export default function TopicCard({ topic, progress = 0 }: TopicCardProps) {
  return (
    <Link href={`/learn/${topic.slug}`}>
      <div className={`${topic.bgColor} rounded-3xl p-6 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-rotate-1 cursor-pointer border-4 border-white group relative`}>
        
        {/* Level Badge (NEW) */}
        <div className="absolute top-4 right-4 bg-white/80 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold text-gray-500">
          Year {topic.level}
        </div>

        {/* Icon */}
        <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
          {topic.icon}
        </div>
        
        {/* Title */}
        <h3 className={`text-2xl font-extrabold ${topic.color} mb-1`}>
          {topic.title}
        </h3>
        <p className="text-gray-500 font-medium text-sm mb-3">
          {topic.titleIndo}
        </p>
        
        {/* Description */}
        <p className="text-gray-600 text-sm mb-4">
          {topic.description}
        </p>
        
        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-xs font-bold text-gray-500 mb-1">
            <span>Progress</span>
            <span>{progress}%</span>
          </div>
          <div className="h-3 bg-white rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
        
        {/* Word Count & Button */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-bold text-gray-600">
              {topic.words.length} words
            </span>
          </div>
          <div className={`${topic.color} font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all`}>
            Start
            <ArrowRight className="w-4 h-4" />
          </div>
        </div>
      </div>
    </Link>
  );
}