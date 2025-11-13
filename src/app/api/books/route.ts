// src/app/api/books/route.ts

import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import BookModel from '@/models/Book';

export async function GET(request: NextRequest) {
  try {
    await connectDB();

    const searchParams = request.nextUrl.searchParams;
    const search = searchParams.get('search') || '';
    const tag = searchParams.get('tag') || '';
    const sort = searchParams.get('sort') || 'asc';

    let query: Record<string, unknown> = {};

    if (search) {
      query.title = { $regex: search, $options: 'i' };
    }

    if (tag) {
      query.tags = tag;
    }

    const sortOrder = sort === 'desc' ? -1 : 1;

    const books = await BookModel.find(query).sort({ title: sortOrder }).lean();

    const serializedBooks = books.map((book) => ({
      ...book,
      _id: book._id.toString(),
      createdAt: book.createdAt.toISOString(),
      updatedAt: book.updatedAt.toISOString(),
    }));

    return NextResponse.json(serializedBooks);
  } catch (error) {
    console.error('Error fetching books:', error);
    return NextResponse.json(
      { error: 'Failed to fetch books' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { title, author, tags, coverImage } = body;

    if (!title || !author) {
      return NextResponse.json(
        { error: 'Title and author are required' },
        { status: 400 }
      );
    }

    const newBook = await BookModel.create({
      title,
      author,
      tags: tags || [],
      coverImage: coverImage && coverImage.trim() !== '' ? coverImage.trim() : '',
    });

    const serializedBook = {
      ...newBook.toObject(),
      _id: newBook._id.toString(),
      createdAt: newBook.createdAt.toISOString(),
      updatedAt: newBook.updatedAt.toISOString(),
    };

    return NextResponse.json(serializedBook, { status: 201 });
  } catch (error) {
    console.error('Error creating book:', error);
    return NextResponse.json(
      { error: 'Failed to create book' },
      { status: 500 }
    );
  }
}
