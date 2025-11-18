import AddTask from './components/AddTask.jsx'
import Filter from './components/Filter.jsx'
import ListTask from './components/ListTask.jsx'

export default function App() {
  return (
    <div className="container">
      <h1>ToDo Application</h1>
      <AddTask />
      <Filter />
      <ListTask />
    </div>
  )
}
