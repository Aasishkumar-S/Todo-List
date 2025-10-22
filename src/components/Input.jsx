import React, { useState } from 'react';
import './inp.css';

const Input = ({ list, setList }) => {
  const [item, setItem] = useState('');

  const handleChange = (e) => setItem(e.target.value);

  const handleAdd = () => {
    const trimmedItem = item.trim();
    if (trimmedItem !== '') {
      const updatedList = [...list, { text: trimmedItem, done: false }];
      setList(updatedList);
      setItem('');
    }
  };

 

  
  return (
    <div className="main">
      <input
        type="text"
        value={item}
        onChange={handleChange}
        placeholder="Enter an task..."
        id='inp'
        onKeyDown={(e) => {
    if (e.key === "Enter") handleAdd();
  }}
      />
      <button className="add" onClick={handleAdd}>Add</button>
    </div>
  );
};

export default Input;
