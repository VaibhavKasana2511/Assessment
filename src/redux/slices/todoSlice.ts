import {createSlice, nanoid, PayloadAction} from '@reduxjs/toolkit';

export type TodoItem = {
  id: string;
  title: string;
  completed: boolean;
};

type TodoState = {
  items: TodoItem[];
  lastDeleted?: {
    item: TodoItem;
    index: number;
    deletedAt: number;
  };
};

const initialState: TodoState = {
  items: [],
  lastDeleted: undefined,
};

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<TodoItem>) {
        state.items.unshift(action.payload);
        state.lastDeleted = undefined;
      },
      prepare(title: string) {
        return {
          payload: {
            id: nanoid(),
            title: title.trim(),
            completed: false,
          } satisfies TodoItem,
        };
      },
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const item = state.items.find(t => t.id === action.payload);
      if (item) item.completed = !item.completed;
    },
    updateTodoTitle(state, action: PayloadAction<{id: string; title: string}>) {
      const item = state.items.find(t => t.id === action.payload.id);
      if (!item) return;
      item.title = action.payload.title.trim();
    },
    removeTodo(state, action: PayloadAction<string>) {
      const index = state.items.findIndex(t => t.id === action.payload);
      if (index === -1) return;
      const [removed] = state.items.splice(index, 1);
      state.lastDeleted = {item: removed, index, deletedAt: Date.now()};
    },
    undoRemove(state) {
      const last = state.lastDeleted;
      if (!last) return;
      const insertAt = Math.min(Math.max(last.index, 0), state.items.length);
      state.items.splice(insertAt, 0, last.item);
      state.lastDeleted = undefined;
    },
    clearTodos(state) {
      state.items = [];
      state.lastDeleted = undefined;
    },
  },
});

export const {
  addTodo,
  toggleTodo,
  updateTodoTitle,
  removeTodo,
  undoRemove,
  clearTodos,
} = todoSlice.actions;
export default todoSlice.reducer;

