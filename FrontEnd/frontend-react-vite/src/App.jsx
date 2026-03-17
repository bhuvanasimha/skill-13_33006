import { useEffect, useState } from 'react'
import './App.css'

function App() {

  const [message, setMessage] = useState("Loading...")

  useEffect(() => {
    fetch("http://localhost:8080/api/message")
      .then(res => res.text())
      .then(data => setMessage(data))
  }, [])

  return (
    <div>
      <h1>Full Stack Application</h1>
      <h2>{message}</h2>
    </div>
  )
}

export default App