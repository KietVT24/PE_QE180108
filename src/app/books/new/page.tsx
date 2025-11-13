// src/app/books/new/page.tsx

'use client';

import { useRouter } from 'next/navigation';
import BookForm from '@/components/BookForm';
import Navbar from '@/components/Navbar';
import { BookFormData } from '@/types/book';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewBookPage() {
  const router = useRouter();

  const handleSubmit = async (data: BookFormData) => {
    const response = await fetch('/api/books', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to create book');
    }

    router.push('/');
  };

  return (
    <div className="min-h-screen bg-gradient-warm bg-bookshelf-pattern">
      <Navbar />
      <div className="flex items-center justify-center px-4 py-12 sm:py-16 min-h-[calc(100vh-4rem)]">
        <div className="w-full max-w-3xl">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 text-primary-700 hover:text-primary-900 mb-8 transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">Back to Library</span>
          </Link>
          <BookForm onSubmit={handleSubmit} submitLabel="Add to Collection" />
        </div>
      </div>
    </div>
  );
}
