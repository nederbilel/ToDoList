import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, editTask } from '../tasks/tasksSlice.js'

export default function Task({ task }) {
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(task.description)

  const save = () => {
    const desc = text.trim()
    if (!desc) return
    dispatch(editTask({ id: task.id, description: desc }))
    setEditing(false)
  }

  return (
    <li className={`task ${task.isDone ? 'done' : ''}`}>
      <label className="task-left">
        <input
          type="checkbox"
          checked={task.isDone}
          onChange={() => dispatch(toggleTask(task.id))}
        />
        {editing ? (
          <input
            className="input inline"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') save()
              if (e.key === 'Escape') {
                setText(task.description)
                setEditing(false)
              }
            }}
            autoFocus
          />
        ) : (
          <span className="desc">{task.description}</span>
        )}
      </label>
      <div className="task-actions">
        {editing ? (
          <>
            <button className="btn small primary" onClick={save}>Save</button>
            <button
              className="btn small"
              onClick={() => {
                setText(task.description)
                setEditing(false)
              }}
            >Cancel</button>
          </>
        ) : (
          <button className="btn small" onClick={() => setEditing(true)}>Edit</button>
        )}
      </div>
    </li>
  )
}
