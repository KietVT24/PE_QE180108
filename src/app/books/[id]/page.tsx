// src/app/books/[id]/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Book, BookFormData } from '@/types/book';
import BookForm from '@/components/BookForm';
import Navbar from '@/components/Navbar';
import LoadingSpinner from '@/components/LoadingSpinner';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import Link from 'next/link';

interface EditBookPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function EditBookPage({ params }: EditBookPageProps) {
  const router = useRouter();
  const [book, setBook] = useState<Book | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [bookId, setBookId] = useState<string>('');

  useEffect(() => {
    params.then((resolvedParams) => {
      setBookId(resolvedParams.id);
    });
  }, [params]);

  useEffect(() => {
    if (bookId) {
      fetchBook();
    }
  }, [bookId]);

  const fetchBook = async () => {
    try {
      setIsLoading(true);
      const response = await fetch(`/api/books/${bookId}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch book');
      }

      const data = await response.json();
      setBook(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load book');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (data: BookFormData) => {
    const response = await fetch(`/api/books/${bookId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to update book');
    }

    router.push('/');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-warm bg-bookshelf-pattern">
        <Navbar />
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner size="lg" text="Loading book details..." />
        </div>
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen bg-gradient-warm bg-bookshelf-pattern">
        <Navbar />
        <div className="flex items-center justify-center px-4 py-20 min-h-[calc(100vh-4rem)]">
          <div className="max-w-md w-full text-center bg-white rounded-2xl shadow-elegant p-8 animate-scale-in">
            <div className="w-16 h-16 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertCircle className="w-8 h-8 text-accent-600" />
            </div>
            <h2 className="text-2xl font-display font-bold text-warm-800 mb-2">
              Book Not Found
            </h2>
            <p className="text-warm-600 mb-6">{error || 'The requested book could not be found.'}</p>
            <Link href="/" className="btn-primary inline-flex items-center space-x-2">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Library</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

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
          <BookForm
            initialData={{
              title: book.title,
              author: book.author,
              tags: book.tags,
              coverImage: book.coverImage,
            }}
            onSubmit={handleSubmit}
            submitLabel="Update Book"
          />
        </div>
      </div>
    </div>
  );
}
