/** Одна задача. */
export interface Todo {
  id: number;
  text: string;
  done: boolean;
  createdAt: number;
}

export type TodoFilter = 'all' | 'active' | 'done';
