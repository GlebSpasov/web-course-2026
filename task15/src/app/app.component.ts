import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import { TodoItemComponent } from './todo-item.component';
import { Todo, TodoFilter } from './todo.model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule, NgFor, NgIf, TodoItemComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  // свойства компонента: связаны с шаблоном
  newText = '';
  filter: TodoFilter = 'all';

  // Dependency Injection: Angular сам подставляет готовый экземпляр сервиса
  constructor(private readonly todoService: TodoService) {}

  get visibleTodos(): Todo[] {
    const todos = this.todoService.todos;
    if (this.filter === 'active') return todos.filter((t) => !t.done);
    if (this.filter === 'done') return todos.filter((t) => t.done);
    return todos;
  }

  get stats() {
    return this.todoService.getStats();
  }

  // методы компонента: вызываются из шаблона по событиям
  addTodo(): void {
    if (this.todoService.add(this.newText)) this.newText = '';
  }

  onToggle(id: number): void {
    this.todoService.toggle(id);
  }

  onRemove(id: number): void {
    this.todoService.remove(id);
  }

  trackById(_index: number, todo: Todo): number {
    return todo.id;
  }
}
