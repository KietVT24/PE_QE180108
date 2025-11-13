// src/components/EmptyState.tsx

'use client';

import Link from 'next/link';
import { BookOpen, Plus } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-12 max-w-3xl mx-auto">
      <div className="relative mb-8">
        <div className="absolute inset-0 bg-primary-200 rounded-full blur-3xl opacity-50 animate-pulse"></div>
        <BookOpen className="w-24 h-24 sm:w-32 sm:h-32 text-primary-600 relative animate-float" strokeWidth={1.5} />
      </div>
      
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-warm-800 mb-4">
        Your Library Awaits
      </h2>
      
      <p className="text-base sm:text-lg text-warm-600 mb-8 max-w-xl">
        Start building your personal collection by adding your first book. Every great library begins with a single book.
      </p>
      
      <Link
        href="/books/new"
        className="btn-primary inline-flex items-center space-x-2 group mb-12"
      >
        <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform duration-300" />
        <span>Add Your First Book</span>
      </Link>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-2">
            <span className="text-2xl">📚</span>
          </div>
          <p className="text-sm text-warm-600">Organize</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-2">
            <span className="text-2xl">🏷️</span>
          </div>
          <p className="text-sm text-warm-600">Tag</p>
        </div>
        <div className="flex flex-col items-center">
          <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center mb-2">
            <span className="text-2xl">🔍</span>
          </div>
          <p className="text-sm text-warm-600">Search</p>
        </div>
      </div>
    </div>
  );
}
