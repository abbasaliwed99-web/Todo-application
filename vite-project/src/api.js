import axios from 'axios';
const API = axios.create({
  baseURL: 'http://localhost:3000',
});
export const getTodos = () => API.get('/getTodos');
export const addTodo = (todo) => API.post('/addTodo', todo);
export const updateTodo = (id, todo) => API.put(`/updateTodo/${id}`, todo);
export const deleteTodo = (id) => API.delete(`/deleteTodo/${id}`);
