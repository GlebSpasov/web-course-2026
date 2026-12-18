import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Todo } from './todo.model';

/** Одна задача. @Input — аналог props «вниз», @Output — аналог колбэков props «вверх». */
@Component({
  selector: 'app-todo-item',
  standalone: true,
  template: `
    <label [class.done]="todo.done">
      <input type="checkbox" [checked]="todo.done" (change)="toggled.emit(todo.id)" />
      <span>{{ todo.text }}</span>
    </label>
    <button type="button" aria-label="Удалить" (click)="removed.emit(todo.id)">✕</button>
  `,
  styles: [`
    :host { display: flex; justify-content: space-between; align-items: center; }
    .done span { text-decoration: line-through; opacity: .6; }
    button { border: none; background: transparent; cursor: pointer; font-size: 1rem; }
  `],
})
export class TodoItemComponent {
  @Input({ required: true }) todo!: Todo;
  @Output() toggled = new EventEmitter<number>();
  @Output() removed = new EventEmitter<number>();
}
