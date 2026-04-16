import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodoAction, deleteTodoAction } from '../redux/actions';

const Todo = () => {
  const [inputText, setInputText] = useState('');
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    
    const newTodo = {
      id: Date.now(),
      text: inputText.trim(),
    };
    
    dispatch(addTodoAction(newTodo));
    setInputText('');
  };

  const handleDelete = (id) => {
    dispatch(deleteTodoAction(id));
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Todo</h1>
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Enter todo"
          value={inputText}
          className="border p-2 mr-2 rounded"
        />
        <button 
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Add Todo
        </button>
      </form>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li 
            key={todo.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            <span>{todo.text}</span>
            <button
              onClick={() => handleDelete(todo.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todo;