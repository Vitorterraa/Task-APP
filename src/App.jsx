import { useState, useEffect } from 'react'
import Header from "./components/Header/index"
import TaskInput from "./components/TaskInput/index"
import styles from './App.module.css'
import Clock from "./components/Clock/index"

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks")
    return saved ? JSON.parse(saved) : []
  })

  const addTask = (task) => {
    setTasks([...tasks, { id: Date.now(), 
        text: task, completed: false }])
  }

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  return (
    <>
      <Header />
      <Clock />
      <TaskInput addTask={addTask} />

      <div className='styles.listsContainer'>

      </div>
    </>
  )
}