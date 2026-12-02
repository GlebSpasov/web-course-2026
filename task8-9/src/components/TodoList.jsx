import React from 'react';
import TodoItem from './TodoItem';

const TodoList = React.memo(function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) return <p className="empty">Задач нет</p>;
  return (
      <ul className="todo-list">
        {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} onToggle={onToggle} onDelete={onDelete} />
        ))}
      </ul>
  );
});

export default TodoList;