import { useDispatch, useSelector } from 'react-redux'
import { setFilter, clearCompleted } from '../tasks/tasksSlice.js'

export default function Filter() {
  const dispatch = useDispatch()
  const filter = useSelector((s) => s.tasks.filter)

  const set = (f) => dispatch(setFilter(f))

  return (
    <div className="filter">
      <div className="btn-group">
        <button className={`btn ${filter === 'all' ? 'active' : ''}`} onClick={() => set('all')}>All</button>
        <button className={`btn ${filter === 'done' ? 'active' : ''}`} onClick={() => set('done')}>Done</button>
        <button className={`btn ${filter === 'not' ? 'active' : ''}`} onClick={() => set('not')}>Not Done</button>
      </div>
      <button className="btn" onClick={() => dispatch(clearCompleted())}>Clear Completed</button>
    </div>
  )
}
