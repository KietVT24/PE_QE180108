// src/components/Navbar.tsx

'use client';

import Link from 'next/link';
import { BookOpen, Home, Plus } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-primary-700 to-primary-600 shadow-elegant sticky top-0 z-50 w-full">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center space-x-2 sm:space-x-3 group">
            <BookOpen className="w-6 h-6 sm:w-8 sm:h-8 text-secondary-100 group-hover:rotate-12 transition-transform duration-300" />
            <span className="text-lg sm:text-2xl font-display font-bold text-secondary-50">
              My Library
            </span>
          </Link>

          <div className="flex items-center space-x-3 sm:space-x-5">
            <Link
              href="/"
              className="flex items-center space-x-2 text-secondary-100 hover:text-brown-400 transition-colors duration-200 font-medium px-3 py-2 rounded-lg hover:bg-primary-800"
            >
              <Home className="w-5 h-5" />
              <span className="hidden sm:inline">Home</span>
            </Link>
            <Link
              href="/books/new"
              className="flex items-center space-x-2 bg-accent-500 hover:bg-accent-600 text-brown-100 px-3 sm:px-4 py-2 rounded-lg transition-all duration-200 hover:shadow-lg font-medium"
            >
              <Plus className="w-5 h-5" />
              <span className="hidden sm:inline">Add Book</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
