// src/components/SearchBar.tsx

'use client';

import { Search, X } from 'lucide-react';

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const handleClear = () => {
    onChange('');
  };

  return (
    <div className="relative group">
      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-600 group-focus-within:text-primary-800 transition-colors" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search your collection..."
        className="input-field w-full pl-12 pr-12 py-4 text-base shadow-soft border-2 border-warm-300 focus:border-primary-600 text-warm-900 placeholder:text-warm-500"
      />
      {value && (
        <button
          onClick={handleClear}
          className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 hover:bg-red-100 rounded-full transition-colors"
          aria-label="Clear search"
        >
          <X className="w-5 h-5 text-red-600 hover:text-red-700" />
        </button>
      )}
    </div>
  );
}
