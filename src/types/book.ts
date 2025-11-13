// src/types/book.ts

export interface Book {
  _id: string;
  title: string;
  author: string;
  tags: string[];
  coverImage?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface BookFormData {
  title: string;
  author: string;
  tags: string[];
  coverImage?: string;
}

export type SortOrder = 'asc' | 'desc';
