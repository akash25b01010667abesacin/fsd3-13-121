function Book(props) {
  return (
    <div className="max-w-xs rounded-xl overflow-hidden shadow-md bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300 flex flex-col">
      <img
        src={props.image}
        alt={props.name}
        className="w-full h-56 object-cover"
      />
      <div className="p-4 flex flex-col justify-between flex-grow">
        <h1 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2">
          {props.name}
        </h1>
        <div className="flex items-center justify-between mt-auto pt-2 border-t border-gray-100">
          <h2 className="text-xl font-semibold text-indigo-600">
            {props.price}
          </h2>
          <h2 className="text-sm font-medium text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full">
            ★ {props.rating}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default Book;