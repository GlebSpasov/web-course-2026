# Лабораторная №15: Todo-list на Angular

Todo-list (из лабораторных №3 и 8–9), переписанный на Angular 19 (standalone-компоненты).

## Запуск
```bash
npm install
npm start          # ng serve, откроется http://localhost:4200
```
(Проект равнозначен созданному через `ng new todo-angular` со стилями CSS и без routing.)

## Что использовано
| Требование | Где |
|---|---|
| Компонент со свойствами и методами | `app.component.ts` (`newText`, `filter`, `addTodo()`, `onToggle()`, `onRemove()`) |
| `[(ngModel)]` + `FormsModule` | поле ввода и выпадающий список фильтра в `app.component.html` |
| `*ngFor` | вывод списка задач |
| `*ngIf` | сообщение «Список пуст» |
| Сервис с DI | `todo.service.ts` (`@Injectable`), внедряется в `AppComponent` через конструктор |

Дополнительно: дочерний компонент `todo-item.component.ts` с `@Input` / `@Output`, сохранение задач в `localStorage` внутри сервиса.

## Структура
```
src/
  main.ts                       запуск приложения (bootstrapApplication)
  app/
    app.component.ts/.html/.css корневой компонент
    todo-item.component.ts      одна задача
    todo.service.ts             хранение и обработка задач (DI)
    todo.model.ts               типы Todo и TodoFilter
```

## Angular и React в моём проекте
> Перепишите своими словами (2–4 предложения) — это требование задания.

Черновик: в React состояние задач лежало в `useState` родителя и передавалось вниз через props вместе с колбэками, а в Angular оно вынесено в
сервис `TodoService`, который создаётся один раз и внедряется в компонент через конструктор (DI). Двустороннее `[(ngModel)]` заменяет связку
`value` + `onChange` + `setText`: поле и свойство `newText` синхронизируются сами, но «магии» больше, чем в явном React-коде.
`@Input`/`@Output` в `TodoItemComponent` — это аналог props и колбэков `onToggle`/`onDelete`. Шаблоны с `*ngFor` и `*ngIf` ближе к HTML,
чем JSX с `map`, но требуют знать директивы и импортировать их в компонент.

## Примечание
В новых версиях Angular вместо `*ngIf` и `*ngFor` рекомендуются `@if` и `@for`; здесь использованы классические директивы, как требует задание.
