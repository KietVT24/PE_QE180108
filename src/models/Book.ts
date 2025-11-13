// src/models/Book.ts

import mongoose, { Schema, Model } from 'mongoose';
import { Book } from '@/types/book';

type BookDocument = Omit<Book, '_id'> & { _id: mongoose.Types.ObjectId };

const BookSchema = new Schema<BookDocument>(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
    },
    author: {
      type: String,
      required: [true, 'Author is required'],
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    coverImage: {
      type: String,
      default: '',
    },
  },
  {
    timestamps: true,
  }
);

const BookModel: Model<BookDocument> = 
  mongoose.models.Book || mongoose.model<BookDocument>('Book', BookSchema);

export default BookModel;
