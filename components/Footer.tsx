import React from 'react';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          
          {/* Brand */}
<div>
  <div className="flex items-center gap-2 mb-4">
    <img 
      src="/indo-flag.png" 
      alt="Indonesian Flag" 
      width={32}
      height={32}
      className="object-cover border border-white rounded-sm"
    />
    <span className="text-xl font-bold">Bahasa Buddies</span>
  </div>
  <p className="text-gray-400">
    Making Indonesian fun and easy for Australian students!
  </p>
</div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Learn</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/learn/greetings" className="hover:text-white">Greetings</Link></li>
              <li><Link href="/learn/numbers" className="hover:text-white">Numbers</Link></li>
              <li><Link href="/learn/colors" className="hover:text-white">Colors</Link></li>
              <li><Link href="/learn/animals" className="hover:text-white">Animals</Link></li>
            </ul>
          </div>

          {/* For Teachers */}
          <div>
            <h4 className="font-bold mb-4">For Teachers</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="#" className="hover:text-white">Lesson Plans</Link></li>
              <li><Link href="#" className="hover:text-white">Printable Worksheets</Link></li>
              <li><Link href="#" className="hover:text-white">Class Progress</Link></li>
              <li><Link href="#" className="hover:text-white">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
  <p className="flex items-center justify-center gap-1">
    Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> for Australian students
  </p>
  <p className="mt-2">© 2026 Bahasa Buddies. Selamat belajar! 🎉</p>
</div>
      </div>
    </footer>
  );
}