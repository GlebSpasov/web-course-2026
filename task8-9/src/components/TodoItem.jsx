import React from 'react';

const TodoItem = React.memo(function TodoItem({ todo, onToggle, onDelete }) {
    const { id, text, done } = todo;
    return (
        <li className={done ? 'todo done' : 'todo'}>
            <label>
                <input type="checkbox" checked={done} onChange={() => onToggle(id)} />
                <span>{text}</span>
            </label>
            <button onClick={() => onDelete(id)} aria-label="Удалить">✕</button>
        </li>
    );
});

export default TodoItem;