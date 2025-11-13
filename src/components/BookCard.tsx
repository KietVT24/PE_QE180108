// src/components/BookCard.tsx

'use client';

import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Book } from '@/types/book';
import { Edit2, Trash2, BookOpen } from 'lucide-react';

interface BookCardProps {
  book: Book;
  onDelete: (id: string) => void;
}

export default function BookCard({ book, onDelete }: BookCardProps) {
  const router = useRouter();

  const handleCardClick = () => {
    router.push(`/books/${book._id}`);
  };

  const handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    router.push(`/books/${book._id}`);
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete(book._id);
  };

  return (
    <div 
      className="group relative bg-white rounded-xl shadow-book hover:shadow-book-hover card-hover overflow-hidden animate-fade-in cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative h-80 bg-gradient-to-br from-primary-100 to-secondary-200 overflow-hidden">
        {book.coverImage ? (
          <Image
            src={book.coverImage}
            alt={book.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <BookOpen 
                className="w-20 h-20 text-primary-400 mx-auto mb-2" 
                strokeWidth={1.5}
              />
              <p className="text-primary-600 font-medium text-sm">No Cover</p>
            </div>
          </div>
        )}
        
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="absolute bottom-4 right-4 flex space-x-2">
            <button
              onClick={handleEdit}
              className="p-2 bg-white/90 hover:bg-white rounded-full shadow-lg transform translate-y-8 group-hover:translate-y-0 transition-all duration-300"
              aria-label="Edit book"
            >
              <Edit2 className="w-5 h-5 text-primary-700" />
            </button>
            <button
              onClick={handleDelete}
              className="p-2 bg-white/90 hover:bg-accent-500 hover:text-white rounded-full shadow-lg transform translate-y-8 group-hover:translate-y-0 transition-all duration-300 delay-75"
              aria-label="Delete book"
            >
              <Trash2 className="w-5 h-5 text-accent-600 group-hover:text-white" />
            </button>
          </div>
        </div>
      </div>

      <div className="p-7">
        <h3 className="book-title text-lg text-warm-900 line-clamp-2 mb-4 group-hover:text-primary-800 transition-colors font-bold">
          {book.title}
        </h3>
        <p className="author-name text-sm text-warm-700 mb-5 font-medium">
          by {book.author}
        </p>
        
        {book.tags.length > 0 && (
          <div className="flex flex-wrap gap-2.5">
            {book.tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="tag-badge bg-primary-100 text-primary-800 hover:bg-primary-200 border border-primary-200 font-medium"
              >
                {tag}
              </span>
            ))}
            {book.tags.length > 3 && (
              <span className="tag-badge bg-blue-100 text-blue-800 border border-blue-200 font-medium">
                +{book.tags.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
