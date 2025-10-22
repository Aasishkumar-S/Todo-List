import React, { useState } from 'react';
import Input from './components/Input';
import List from './components/List/List';
import './App.css'

const App = () => {
  const [list, setList] = useState([]);

  const handleListUpdate = (updatedList) => {
    setList(updatedList);
  };

  const handleDelete = (index) => {
    const updatedList = list.filter((_, id) => id !== index);
    setList(updatedList);
  };

  const handleStrike = (index) => {
    const updatedList = list.map((item, id) =>
      id === index ? { ...item, done: !item.done } : item
    );
    setList(updatedList);
  };

  const handleEdit = (index, newText) => {
    const updatedList = list.map((item, id) =>
      id === index ? { ...item, text: newText } : item
    );
    setList(updatedList);
  };

  return (
    
    <div className='todo'>  
     <h1>TODO LIST</h1>
      <Input list={list} setList={handleListUpdate} />
      <List
        items={list}
        onDelete={handleDelete}
        onStrike={handleStrike}
        onEdit={handleEdit}
      />
    </div>
  );
};

export default App;
