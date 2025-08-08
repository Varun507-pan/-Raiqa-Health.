import React from 'react';

const Counter = ({ count, setCount, addToList }) => {
  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count > 0 ? count - 1 : 0);

  return (
    <div className="bg-gray-900 p-6 rounded-2xl shadow-lg w-full max-w-sm mx-auto mb-8">
      <h2 className="text-white text-2xl font-semibold mb-4 text-center">Counter</h2>
      
      <div className="text-5xl font-bold text-blue-400 mb-6 text-center">{count}</div>

      <div className="flex justify-center gap-4">
        <button
          onClick={increment}
          className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow transition duration-200"
        >
          +
        </button>
        <button
          onClick={decrement}
          className="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow transition duration-200"
        >
          -
        </button>
        <button
          onClick={addToList}
          className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg shadow transition duration-200"
        >
          Add
        </button>
      </div>
    </div>
  );
};

export default Counter;
