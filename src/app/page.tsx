// src/app/page.tsx

'use client';

import { useState, useEffect } from 'react';
import { Book, SortOrder } from '@/types/book';
import Navbar from '@/components/Navbar';
import BookCard from '@/components/BookCard';
import SearchBar from '@/components/SearchBar';
import TagFilter from '@/components/TagFilter';
import SortDropdown from '@/components/SortDropdown';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import EmptyState from '@/components/EmptyState';
import LoadingSpinner from '@/components/LoadingSpinner';
import { Library } from 'lucide-react';

export default function HomePage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [filteredBooks, setFilteredBooks] = useState<Book[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [sortOrder, setSortOrder] = useState<SortOrder>('asc');
  const [allTags, setAllTags] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteModal, setDeleteModal] = useState<{ isOpen: boolean; bookId: string; bookTitle: string }>({
    isOpen: false,
    bookId: '',
    bookTitle: '',
  });

  useEffect(() => {
    fetchBooks();
  }, []);

  useEffect(() => {
    filterAndSortBooks();
  }, [books, searchQuery, selectedTag, sortOrder]);

  const fetchBooks = async () => {
    try {
      setIsLoading(true);
      const response = await fetch('/api/books');
      if (!response.ok) throw new Error('Failed to fetch books');
      const data = await response.json();
      
      const booksWithDates = data.map((book: Book) => ({
        ...book,
        createdAt: new Date(book.createdAt),
        updatedAt: new Date(book.updatedAt),
      }));
      
      setBooks(booksWithDates);
      extractTags(booksWithDates);
    } catch (error) {
      console.error('Error fetching books:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const extractTags = (booksList: Book[]) => {
    const tagsSet = new Set<string>();
    booksList.forEach((book) => {
      book.tags.forEach((tag) => tagsSet.add(tag));
    });
    setAllTags(Array.from(tagsSet).sort());
  };

  const filterAndSortBooks = () => {
    let result = [...books];

    if (searchQuery) {
      result = result.filter((book) =>
        book.title.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedTag) {
      result = result.filter((book) => book.tags.includes(selectedTag));
    }

    result.sort((a, b) => {
      const comparison = a.title.localeCompare(b.title);
      return sortOrder === 'asc' ? comparison : -comparison;
    });

    setFilteredBooks(result);
  };

  const handleDeleteClick = (bookId: string, bookTitle: string) => {
    setDeleteModal({ isOpen: true, bookId, bookTitle });
  };

  const handleDeleteConfirm = async () => {
    try {
      const response = await fetch(`/api/books/${deleteModal.bookId}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete book');

      setBooks((prev) => prev.filter((book) => book._id !== deleteModal.bookId));
      setDeleteModal({ isOpen: false, bookId: '', bookTitle: '' });
    } catch (error) {
      console.error('Error deleting book:', error);
      alert('Failed to delete book');
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModal({ isOpen: false, bookId: '', bookTitle: '' });
  };

  return (
    <div className="min-h-screen bg-gradient-warm bg-bookshelf-pattern">
      <Navbar />

      {isLoading ? (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)]">
          <LoadingSpinner size="lg" text="Loading your collection..." />
        </div>
      ) : books.length === 0 ? (
        <div className="flex items-center justify-center min-h-[calc(100vh-4rem)] px-4">
          <EmptyState />
        </div>
      ) : (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 max-w-7xl">
          <div className="text-center mb-16 animate-fade-in">
            <div className="flex items-center justify-center mb-6">
              <Library className="w-12 h-12 sm:w-14 sm:h-14 text-primary-600 mr-4" strokeWidth={1.5} />
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-warm-800">
                Your Personal Library
              </h1>
            </div>
            <p className="text-base sm:text-lg text-warm-600 max-w-2xl mx-auto mt-2">
              Discover, organize, and cherish your book collection
            </p>
          </div>

          <div className="mb-12 space-y-6 bg-white/70 backdrop-blur-sm rounded-2xl p-8 sm:p-10 shadow-soft">
            <div className="mb-2">
              <SearchBar value={searchQuery} onChange={setSearchQuery} />
            </div>
            
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center justify-between pt-4">
              <TagFilter
                tags={allTags}
                selectedTag={selectedTag}
                onChange={setSelectedTag}
              />
              <SortDropdown value={sortOrder} onChange={setSortOrder} />
            </div>

            {(searchQuery || selectedTag) && (
              <div className="flex items-center justify-between py-4 px-6 bg-blue-50 border border-blue-200 rounded-lg mt-4">
                <p className="text-sm text-blue-900 font-medium">
                  <span className="font-bold">{filteredBooks.length}</span> {filteredBooks.length === 1 ? 'book' : 'books'} found
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedTag('');
                  }}
                  className="text-sm text-blue-700 hover:text-blue-900 font-semibold underline decoration-blue-700 hover:decoration-blue-900 transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>

          {filteredBooks.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-24 animate-fade-in">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-warm-100 rounded-full mb-8">
                <Library className="w-12 h-12 text-warm-400" strokeWidth={1.5} />
              </div>
              <h2 className="text-2xl font-display font-bold text-warm-800 mb-4">No books found</h2>
              <p className="text-warm-600 mb-8">Try adjusting your search or filters</p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedTag('');
                }}
                className="btn-secondary"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-8">
              {filteredBooks.map((book, index) => (
                <div
                  key={book._id}
                  style={{ animationDelay: `${index * 50}ms` }}
                  className="animate-slide-up"
                >
                  <BookCard
                    book={book}
                    onDelete={(id) => handleDeleteClick(id, book.title)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        bookTitle={deleteModal.bookTitle}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />
    </div>
  );
}
