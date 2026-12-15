import BookList from "./Component/BookList";
import MyButton from "./Component/MyButton";
import ProductList from "./Component/ProductList";
 

function App() {
  return (
    <main className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="mb-1 text-sm font-semibold uppercase tracking-widest text-indigo-600">
            Digital Library
          </p>
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            List of Books
          </h1>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        {/* <MyButton /> */}
      </div>
      <BookList />
    </main>
  );
}

export default App;