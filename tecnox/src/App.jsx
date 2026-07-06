import { useState } from 'react'
import { useNavigate } from 'react-router'
import './App.css'

function App() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  function handleUsernameChange(event) {
    setUsername(event.target.value)
  }

  function handlePasswordChange(event) {
    setPassword(event.target.value)
  }

  async function handleSubmit(event) {
    event.preventDefault()

    const response = await fetch('http://localhost:3000/api/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ username, password })
    })

    const status = response.status
    if (status === 200) {
      navigate('/dashboard')
    } else if (status === 401) {
      alert('Invalid username or password')
    } else {
      alert('Internal Server Error')
    }
  }

  return (
    <>
      <form method="post" onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          id="username"
          placeholder="Nombre de usuario"
          value={username}
          onChange={handleUsernameChange}
        />
        <input
          type="password"
          name="password"
          id="password"
          placeholder="Contraseña"
          value={password}
          onChange={handlePasswordChange}
        />
        <button type="submit">Ingresar</button>
      </form>
    </>
  )
}

export default App
