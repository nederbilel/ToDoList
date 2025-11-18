import { configureStore } from '@reduxjs/toolkit'
import tasksReducer from '../tasks/tasksSlice.js'

export const store = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
})
