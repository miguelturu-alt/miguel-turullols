"use client";

import { useState } from "react";
import { BookCard } from "./BookCard";
import { BookModal, type BookData } from "./BookModal";

export { type BookData };

interface BookGridProps {
  books: BookData[];
}

export function BookGrid({ books }: BookGridProps) {
  const [selectedBook, setSelectedBook] = useState<BookData | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">
        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            imageSrc={book.imageSrc}
            imageAlt={book.imageAlt}
            onClick={() => setSelectedBook(book)}
          />
        ))}
      </div>

      <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
    </>
  );
}
