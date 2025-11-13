# Personal Book Collection Management System

A modern, full-stack web application for managing your personal book collection built with Next.js 14+, TypeScript, Tailwind CSS, and MongoDB.

## Features

- **Book Management**: Create, read, update, and delete books
- **Search**: Search books by title in real-time
- **Filter**: Filter books by tags
- **Sort**: Sort books alphabetically (A-Z / Z-A)
- **Responsive Design**: Mobile-friendly UI with Tailwind CSS
- **Image Support**: Add book covers via URL
- **Tags**: Organize books with custom tags
- **Server-Side Rendering**: Fast page loads with Next.js App Router
- **MongoDB Database**: Persistent storage with MongoDB Atlas

## Tech Stack

- **Frontend**: Next.js 14+ (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS 4
- **Database**: MongoDB with Mongoose ODM
- **Deployment**: Vercel-ready

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js 18.x or higher
- npm or yarn
- MongoDB Atlas account (free tier available)

## Getting Started

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd QE180108
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Sign up for a free account or log in
3. Create a new cluster (free tier M0 is sufficient)
4. Wait for the cluster to be created (2-3 minutes)
5. Click "Connect" on your cluster
6. Choose "Connect your application"
7. Copy the connection string (it looks like: `mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority`)
8. Replace `<username>` with your database username
9. Replace `<password>` with your database password

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:

```env
MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/book-collection?retryWrites=true&w=majority
```

**Important**: Replace the connection string with your actual MongoDB Atlas connection string.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
my-app/
├── src/
│   ├── app/
│   │   ├── page.tsx                    # Main book list page
│   │   ├── layout.tsx                  # Root layout
│   │   ├── globals.css                 # Global styles
│   │   ├── books/
│   │   │   ├── new/
│   │   │   │   └── page.tsx           # Create new book page
│   │   │   └── [id]/
│   │   │       └── page.tsx           # Edit book page
│   │   └── api/
│   │       └── books/
│   │           ├── route.ts           # GET all books, POST new book
│   │           └── [id]/
│   │               └── route.ts       # GET, PUT, DELETE single book
│   ├── components/
│   │   ├── BookCard.tsx               # Individual book display
│   │   ├── BookForm.tsx               # Form for create/edit
│   │   ├── SearchBar.tsx              # Search functionality
│   │   ├── TagFilter.tsx              # Tag filtering
│   │   ├── SortDropdown.tsx           # Sorting options
│   │   └── DeleteConfirmModal.tsx     # Delete confirmation dialog
│   ├── lib/
│   │   └── mongodb.ts                 # MongoDB connection
│   ├── models/
│   │   └── Book.ts                    # Mongoose Book model
│   └── types/
│       └── book.ts                    # TypeScript interfaces
├── .env                                # Environment variables (not in git)
├── .env.example                        # Example environment variables
├── package.json
├── tsconfig.json
├── tailwind.config.ts
└── README.md
```

## API Routes

### Books

- **GET** `/api/books` - Get all books (with optional query params)
  - `?search=title` - Search by title
  - `?tag=tag_name` - Filter by tag
  - `?sort=asc|desc` - Sort by title

- **POST** `/api/books` - Create a new book
  ```json
  {
    "title": "Book Title",
    "author": "Author Name",
    "tags": ["IT", "Programming"],
    "coverImage": "https://example.com/cover.jpg"
  }
  ```

- **GET** `/api/books/[id]` - Get a single book by ID

- **PUT** `/api/books/[id]` - Update a book
  ```json
  {
    "title": "Updated Title",
    "author": "Updated Author",
    "tags": ["New Tag"],
    "coverImage": "https://example.com/new-cover.jpg"
  }
  ```

- **DELETE** `/api/books/[id]` - Delete a book

## Database Schema

```typescript
{
  title: string (required)
  author: string (required)
  tags: string[] (optional, default: [])
  coverImage: string (optional, default: "")
  createdAt: Date (auto-generated)
  updatedAt: Date (auto-generated)
}
```

## Building for Production

```bash
npm run build
npm start
```

## Deployment to Vercel

### 1. Install Vercel CLI (Optional)

```bash
npm i -g vercel
```

### 2. Deploy via Vercel Dashboard

1. Push your code to GitHub, GitLab, or Bitbucket
2. Go to [Vercel](https://vercel.com)
3. Sign in with your Git provider
4. Click "Add New Project"
5. Import your repository
6. Configure environment variables:
   - Add `MONGODB_URI` with your MongoDB connection string
7. Click "Deploy"

### 3. Deploy via Vercel CLI

```bash
vercel
```

Follow the prompts and add your environment variables when asked.

### 4. Configure Environment Variables in Vercel

1. Go to your project in Vercel Dashboard
2. Navigate to "Settings" > "Environment Variables"
3. Add `MONGODB_URI` with your MongoDB connection string
4. Redeploy if necessary

## Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `MONGODB_URI` | MongoDB Atlas connection string | `mongodb+srv://user:pass@cluster.mongodb.net/books` |

## Usage Guide

### Adding a New Book

1. Click "Add New Book" button on the home page
2. Fill in the required fields (Title, Author)
3. Optionally add tags and cover image URL
4. Click "Create Book"

### Editing a Book

1. Click on any book card
2. Modify the fields as needed
3. Click "Update Book"

### Deleting a Book

1. Click the "Delete" button on a book card
2. Confirm the deletion in the modal dialog

### Searching Books

1. Type in the search bar at the top
2. Results filter in real-time

### Filtering by Tag

1. Click on any tag button below the search bar
2. Click "All Tags" to clear the filter

### Sorting Books

1. Use the dropdown menu to select A-Z or Z-A
2. Books will be sorted alphabetically by title

## Troubleshooting

### MongoDB Connection Issues

- Ensure your IP address is whitelisted in MongoDB Atlas
  - Go to Network Access > Add IP Address > Allow Access from Anywhere (for development)
- Verify your connection string is correct
- Check that your database user has read/write permissions

### Build Errors

- Clear Next.js cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

### TypeScript Errors

- Ensure all dependencies are installed
- Run `npm run build` to check for type errors

## License

MIT

## Support

For issues or questions, please open an issue in the repository.
