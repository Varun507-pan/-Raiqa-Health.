
import React from 'react';

const ListView = ({ numbers, sortAsc, toggleSort, resetList }) => {
  const sortedNumbers = [...numbers].sort((a, b) => sortAsc ? a - b : b - a);
  const max = Math.max(...numbers);
  const min = Math.min(...numbers);

  return (
    <div className="w-full max-w-md text-center">
      <div className="mb-4">
        <button onClick={toggleSort} className="bg-purple-500 px-4 py-2 rounded mr-2">
          Sort: {sortAsc ? 'Ascending' : 'Descending'}
        </button>
        <button onClick={resetList} className="bg-gray-700 px-4 py-2 rounded">
          Reset List
        </button>
      </div>
      <ul className="space-y-2">
        {sortedNumbers.map((num, i) => (
          <li
            key={i}
            className={`px-4 py-2 rounded ${
              num === max ? 'bg-yellow-500 text-black' :
              num === min ? 'bg-cyan-500 text-black' :
              'bg-white text-black'
            }`}
          >
            {num}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListView;
