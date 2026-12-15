import { books } from "../data.js";
import Book from "./Book.jsx";

const BookList = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {books.map((item) => (
          <li key={item.id ?? item.name} className="flex h-full">
            <Book {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;