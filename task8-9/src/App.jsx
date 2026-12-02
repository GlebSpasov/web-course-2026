import { useState, useMemo, useCallback } from 'react';
import TodoForm from './components/TodoForm';
import Filters from './components/Filters';
import Stats from './components/Stats';
import TodoList from './components/TodoList';
import { FILTERS } from './filters';
import './App.css';

let nextId = 1;

export default function App() {
    const [todos, setTodos] = useState([]);
    const [filter, setFilter] = useState('all');

    const handleAdd = useCallback((text, done) => {
        setTodos((prev) => [...prev, { id: nextId++, text, done }]);
    }, []);

    const handleToggle = useCallback((id) => {
        setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
    }, []);

    const handleDelete = useCallback((id) => {
        setTodos((prev) => prev.filter((t) => t.id !== id));
    }, []);

    // useMemo: пересчитываем список, только если изменились todos или filter
    const visibleTodos = useMemo(() => {
        return todos.filter(FILTERS[filter].predicate);
    }, [todos, filter]);

    return (
        <div className="app">
            <h1>Todo-list</h1>
            <TodoForm onAdd={handleAdd} />
            <Filters current={filter} onChange={setFilter} />
            <Stats todos={todos} />
            <TodoList todos={visibleTodos} onToggle={handleToggle} onDelete={handleDelete} />
        </div>
    );
}