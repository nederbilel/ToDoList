import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../tasks/tasksSlice.js'

export default function AddTask() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const submit = (e) => {
    e.preventDefault()
    const desc = text.trim()
    if (!desc) return
    dispatch(addTask(desc))
    setText('')
  }

  return (
    <form className="add-form" onSubmit={submit}>
      <input
        className="input"
        type="text"
        placeholder="Add a task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn primary" type="submit">Add</button>
    </form>
  )
}
