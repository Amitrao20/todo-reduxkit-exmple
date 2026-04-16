import { ADD_TODO, DELETE_TODO } from './actionTypes';

export const addTodoAction = (todo) => ({
  type: ADD_TODO,
  payload: todo
});

export const deleteTodoAction = (id) => ({
  type: DELETE_TODO,
  payload: id
});