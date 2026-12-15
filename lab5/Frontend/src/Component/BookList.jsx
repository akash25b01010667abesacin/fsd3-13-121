import { books } from "../data.js";
import Book from "./Book.js";

const BookList = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 py-8">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 place-items-center">
        {books.map((item) => (
          <li key={item.id ?? item.name} className="w-full flex justify-center">
            <Book {...item} />
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BookList;