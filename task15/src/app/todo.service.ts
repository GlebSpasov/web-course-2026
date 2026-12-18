import { Injectable } from '@angular/core';
import { Todo } from './todo.model';

/**
 * Сервис хранит и обрабатывает задачи.
 * В React это был бы useState в родительском компоненте + функции, переданные через props;
 * здесь — отдельный класс, который Angular создаёт один раз (providedIn: 'root')
 * и «внедряет» в любой компонент через конструктор (Dependency Injection).
 */
@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly storageKey = 'todos-angular';
  private nextId = 1;

  todos: Todo[] = [];

  constructor() {
    this.load();
  }

  /** Добавляет задачу. Возвращает false, если текст пустой. */
  add(text: string): boolean {
    const trimmed = text.trim();
    if (!trimmed) return false;
    this.todos = [...this.todos, { id: this.nextId++, text: trimmed, done: false, createdAt: Date.now() }];
    this.save();
    return true;
  }

  toggle(id: number): void {
    this.todos = this.todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    this.save();
  }

  remove(id: number): void {
    this.todos = this.todos.filter((t) => t.id !== id);
    this.save();
  }

  getStats(): { total: number; done: number; left: number } {
    const done = this.todos.filter((t) => t.done).length;
    return { total: this.todos.length, done, left: this.todos.length - done };
  }

  private save(): void {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  private load(): void {
    try {
      const raw = localStorage.getItem(this.storageKey);
      this.todos = raw ? (JSON.parse(raw) as Todo[]) : [];
    } catch {
      this.todos = [];
    }
    this.nextId = this.todos.reduce((max, t) => Math.max(max, t.id), 0) + 1;
  }
}
