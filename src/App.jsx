import React, { useState, useEffect } from 'react';
import Counter from './Components/Counter';
import ListView from './Components/ListView';

const App = () => {
  const [count, setCount] = useState(0);
  const [numbers, setNumbers] = useState(() => {
    const saved = localStorage.getItem('numberList');
    return saved ? JSON.parse(saved) : [];
  });
  const [sortAsc, setSortAsc] = useState(true);

  useEffect(() => {
    localStorage.setItem('numberList', JSON.stringify(numbers));
  }, [numbers]);

  const addToList = () => {
    if (count > 0 && !numbers.includes(count)) {
      setNumbers([...numbers, count]);
    }
    setCount(0);
  };

  const resetList = () => {
    setNumbers([]);
    localStorage.removeItem('numberList');
  };

  const toggleSort = () => {
    setSortAsc(!sortAsc);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-gray-900 to-black text-white py-10 px-4">
      <div className="max-w-2xl w-full mx-auto bg-gray-800 rounded-2xl p-8 shadow-2xl">
        <header className="mb-8 text-center">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
            RAIQA HEALTH
          </h1>
          <p className="text-gray-300 mt-2 text-sm">Assignment: Counter & List App</p>
        </header>

        <Counter count={count} setCount={setCount} addToList={addToList} />

        <div className="mt-10">
          <ListView
            numbers={numbers}
            sortAsc={sortAsc}
            toggleSort={toggleSort}
            resetList={resetList}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
