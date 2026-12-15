function Book(props) {
  return (
    <article className="flex w-full flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <img
        src={props.image}
        alt={props.name}
        className="h-56 w-full object-cover"
        loading="lazy"
      />
      <div className="flex flex-1 flex-col p-4">
        <h2 className="mb-3 line-clamp-2 text-base font-bold text-slate-900">
          {props.name}
        </h2>
        <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-3">
          <span className="text-lg font-semibold text-indigo-600">
            ${Number(props.price).toFixed(2)}
          </span>
          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-sm font-semibold text-amber-700">
            ★ {props.rating}
          </span>
        </div>
      </div>
    </article>
  );
}

export default Book;