import { createSlice, nanoid } from '@reduxjs/toolkit'

const initialState = {
  items: [],
  filter: 'all', // 'all' | 'done' | 'not'
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(description) {
        return { payload: { id: nanoid(), description, isDone: false } }
      },
    },
    toggleTask(state, action) {
      const t = state.items.find((x) => x.id === action.payload)
      if (t) t.isDone = !t.isDone
    },
    editTask(state, action) {
      const { id, description } = action.payload
      const t = state.items.find((x) => x.id === id)
      if (t) t.description = description
    },
    setFilter(state, action) {
      state.filter = action.payload
    },
    clearCompleted(state) {
      state.items = state.items.filter((t) => !t.isDone)
    },
  },
})

export const { addTask, toggleTask, editTask, setFilter, clearCompleted } = tasksSlice.actions
export default tasksSlice.reducer

export const selectFilteredTasks = (state) => {
  const { items, filter } = state.tasks
  if (filter === 'done') return items.filter((t) => t.isDone)
  if (filter === 'not') return items.filter((t) => !t.isDone)
  return items
}
