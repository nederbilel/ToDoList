import { useSelector } from 'react-redux'
import Task from './Task.jsx'
import { selectFilteredTasks } from '../tasks/tasksSlice.js'

export default function ListTask() {
  const tasks = useSelector(selectFilteredTasks)

  if (!tasks.length) return <p className="empty">No tasks yet. Add one above!</p>

  return (
    <ul className="list">
      {tasks.map((t) => (
        <Task key={t.id} task={t} />)
      )}
    </ul>
  )
}
