import { useState } from "react";

const MyButton = () => {
  const [count, setCount] = useState(0);

  const handleIncrement = () => {
    setCount((currentCount) => currentCount + 1);
  };

  const handleDecrement = () => {
    setCount((currentCount) => Math.max(0, currentCount - 1));
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <h2 className="text-lg font-semibold text-gray-800">
        Button Clicked {count} times
      </h2>
      <div className="flex items-center gap-3">
        <button
          onClick={handleDecrement}
          disabled={count === 0}
          type="button"
          className="cursor-pointer rounded-lg bg-red-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-red-600 focus:ring-2 focus:ring-red-400 focus:ring-offset-2 focus:outline-none active:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Decrement
        </button>
        <button
          onClick={handleIncrement}
          type="button"
          className="cursor-pointer rounded-lg bg-blue-500 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-blue-600 focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:outline-none active:bg-blue-700"
        >
          Increment
        </button>
      </div>
    </div>
  );
};

export default MyButton;