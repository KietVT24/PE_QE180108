// src/components/BookForm.tsx

'use client';

import { useState, FormEvent } from 'react';
import { BookFormData } from '@/types/book';
import { BookOpen, User, Image as ImageIcon, Tag, Plus, X, Loader2 } from 'lucide-react';
import Image from 'next/image';

interface BookFormProps {
  initialData?: BookFormData;
  onSubmit: (data: BookFormData) => Promise<void>;
  submitLabel: string;
}

export default function BookForm({ initialData, onSubmit, submitLabel }: BookFormProps) {
  const [formData, setFormData] = useState<BookFormData>(
    initialData || {
      title: '',
      author: '',
      tags: [],
      coverImage: '',
    }
  );
  const [tagInput, setTagInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [imageError, setImageError] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.title.trim() || !formData.author.trim()) {
      setError('Title and author are required');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(formData);
      setSuccess('Book saved successfully!');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save book');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAddTag = () => {
    const trimmedTag = tagInput.trim();
    if (trimmedTag && !formData.tags.includes(trimmedTag)) {
      setFormData({
        ...formData,
        tags: [...formData.tags, trimmedTag],
      });
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData({
      ...formData,
      tags: formData.tags.filter((tag) => tag !== tagToRemove),
    });
  };

  const handleTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleAddTag();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl mx-auto bg-white p-10 md:p-12 rounded-2xl shadow-elegant animate-scale-in">
      <div className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-primary-100 rounded-full mb-5">
          <BookOpen className="w-10 h-10 text-primary-700" strokeWidth={2} />
        </div>
        <h2 className="text-2xl font-display font-bold text-warm-800 mb-3">
          {initialData ? 'Update Book Details' : 'Add New Book'}
        </h2>
        <p className="text-warm-600 mt-2">Fill in the details below to {initialData ? 'update' : 'add'} your book</p>
      </div>

      {error && (
        <div className="mb-10 p-5 bg-red-50 border-l-4 border-red-500 text-red-800 rounded-r-lg animate-slide-up">
          <p className="font-medium">{error}</p>
        </div>
      )}

      {success && (
        <div className="mb-10 p-5 bg-green-50 border-l-4 border-green-500 text-green-800 rounded-r-lg animate-slide-up">
          <p className="font-medium">{success}</p>
        </div>
      )}

      <div className="space-y-8">
        <div>
          <label htmlFor="title" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <BookOpen className="w-4 h-4 mr-2 text-primary-700" />
            Book Title <span className="text-[#DC2626] ml-1 font-bold">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="input-field w-full"
            placeholder="Enter the book title..."
            required
          />
        </div>

        <div>
          <label htmlFor="author" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <User className="w-4 h-4 mr-2 text-primary-700" />
            Author <span className="text-[#DC2626] ml-1 font-bold">*</span>
          </label>
          <input
            type="text"
            id="author"
            value={formData.author}
            onChange={(e) => setFormData({ ...formData, author: e.target.value })}
            className="input-field w-full"
            placeholder="Enter author name..."
            required
          />
        </div>

        <div>
          <label htmlFor="coverImage" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <ImageIcon className="w-4 h-4 mr-2 text-primary-700" />
            Cover Image URL
          </label>
          <input
            type="text"
            id="coverImage"
            value={formData.coverImage || ''}
            onChange={(e) => {
              setFormData({ ...formData, coverImage: e.target.value });
              setImageError(false);
            }}
            className="input-field w-full"
            placeholder="https://example.com/book-cover.jpg"
          />
          <p className="mt-3 text-xs text-gray-500">Enter a valid image URL (optional)</p>
          {formData.coverImage && formData.coverImage.trim() !== '' && (
            <div className="mt-6 relative w-40 h-56 mx-auto rounded-lg overflow-hidden shadow-book border border-gray-200 bg-gray-50">
              {imageError ? (
                <div className="flex items-center justify-center h-full text-red-600 text-sm text-center p-4">
                  Invalid image URL
                </div>
              ) : (
                <Image
                  src={formData.coverImage}
                  alt="Cover preview"
                  fill
                  className="object-cover"
                  onError={() => setImageError(true)}
                  onLoad={() => setImageError(false)}
                  unoptimized
                />
              )}
            </div>
          )}
        </div>

        <div>
          <label htmlFor="tags" className="flex items-center text-sm font-semibold text-gray-700 mb-2">
            <Tag className="w-4 h-4 mr-2 text-primary-700" />
            Tags
          </label>
          <div className="flex gap-3 mb-3">
            <input
              type="text"
              id="tags"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={handleTagKeyDown}
              className="input-field flex-1"
              placeholder="e.g., Fiction, Mystery, Bestseller..."
            />
            <button
              type="button"
              onClick={handleAddTag}
              className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-all hover:shadow-lg flex items-center space-x-2 font-medium h-[48px]"
            >
              <Plus className="w-4 h-4" />
              <span>Add</span>
            </button>
          </div>
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2.5">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-800 rounded-full font-medium transition-all hover:bg-primary-200 border border-primary-200"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:bg-primary-300 rounded-full p-0.5 transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="flex gap-4 mt-10 pt-10 border-t border-gray-200">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary flex-1 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <BookOpen className="w-5 h-5" />
              <span>{submitLabel}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
