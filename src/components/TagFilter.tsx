// src/components/TagFilter.tsx

'use client';

import { Tag } from 'lucide-react';

interface TagFilterProps {
  tags: string[];
  selectedTag: string;
  onChange: (tag: string) => void;
}

export default function TagFilter({ tags, selectedTag, onChange }: TagFilterProps) {
  if (tags.length === 0) return null;

  return (
    <div className="space-y-5">
      <div className="flex items-center space-x-2 text-warm-900">
        <Tag className="w-5 h-5 text-primary-700" />
        <span className="text-sm font-bold">Filter by Tag</span>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          onClick={() => onChange('')}
          className={`tag-badge transition-all font-medium ${
            selectedTag === ''
              ? 'bg-primary-700 text-white shadow-lg border-2 border-primary-800'
              : 'bg-white text-warm-800 border-2 border-warm-300 hover:border-primary-500 hover:text-primary-700'
          }`}
        >
          All Books
        </button>
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => onChange(tag)}
            className={`tag-badge transition-all font-medium ${
              selectedTag === tag
                ? 'bg-primary-700 text-white shadow-lg border-2 border-primary-800'
                : 'bg-white text-warm-800 border-2 border-warm-300 hover:border-primary-500 hover:text-primary-700'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  );
}
