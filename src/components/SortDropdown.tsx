// src/components/SortDropdown.tsx

'use client';

import { SortOrder } from '@/types/book';
import { ArrowDownAZ, ArrowUpAZ } from 'lucide-react';

interface SortDropdownProps {
  value: SortOrder;
  onChange: (value: SortOrder) => void;
}

export default function SortDropdown({ value, onChange }: SortDropdownProps) {
  return (
    <div className="flex items-center space-x-4">
      <label htmlFor="sort" className="text-sm font-bold text-warm-900 whitespace-nowrap">
        Sort by:
      </label>
      <div className="relative">
        <select
          id="sort"
          value={value}
          onChange={(e) => onChange(e.target.value as SortOrder)}
          className="input-field pr-10 appearance-none cursor-pointer bg-white shadow-soft font-medium text-warm-800 border-2 border-warm-300 hover:border-primary-500 focus:border-primary-600"
        >
          <option value="asc">A → Z</option>
          <option value="desc">Z → A</option>
        </select>
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          {value === 'asc' ? (
            <ArrowDownAZ className="w-5 h-5 text-primary-700" />
          ) : (
            <ArrowUpAZ className="w-5 h-5 text-primary-700" />
          )}
        </div>
      </div>
    </div>
  );
}
