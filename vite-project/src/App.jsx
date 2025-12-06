import { useState, useEffect } from 'react';
import { getTodos, addTodo, updateTodo, deleteTodo } from './api';
import { FaTrash, FaEdit } from 'react-icons/fa';
import './app.css';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    const { data } = await getTodos();
    setTodos(data);
  };

  const handleAdd = async () => {
    if (!newTodo.trim()) return;
    await addTodo({ task: newTodo, completed: false });
    setNewTodo('');
    fetchTodos();
  };

  const handleDelete = async (id) => {
    await deleteTodo(id);
    fetchTodos();
  };

  const handleEdit = (todo) => {
    setEditingId(todo.id);
    setEditingText(todo.task);
  };

  const handleUpdate = async (id) => {
    await updateTodo(id, { task: editingText });
    setEditingId(null);
    setEditingText('');
    fetchTodos();
  };

  const toggleComplete = async (todo) => {
    await updateTodo(todo.id, { completed: !todo.completed });
    fetchTodos();
  };

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">Todo App</h1>

        <div className="input-row">
          <input
            type="text"
            className="input"
            placeholder="Add new todo"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
          />

          <button onClick={handleAdd} className="btn-add">
            Add
          </button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className="todo-item">
              {editingId === todo.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  className="edit-input"
                />
              ) : (
                <span
                  onClick={() => toggleComplete(todo)}
                  className={`todo-text ${todo.completed ? 'completed' : ''}`}
                >
                  {todo.task}
                </span>
              )}

              <div className="actions">
                {editingId === todo.id ? (
                  <button
                    onClick={() => handleUpdate(todo.id)}
                    className="btn-save"
                  >
                    Save
                  </button>
                ) : (
                  <button onClick={() => handleEdit(todo)} className="btn-edit">
                    <FaEdit />
                  </button>
                )}

                <button onClick={() => handleDelete(todo.id)} className="btn-delete">
                  <FaTrash />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default App;
