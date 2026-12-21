import AuthForm from './AuthForm'
import { useEffect, useState } from 'react'

// reading the api address from the .env file
const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [specimens, setSpecimens] = useState<unknown>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    // ask the api for the specimens when the page loads
    fetch(`${API_URL}/specimens`)
      .then((res) => {
        if (!res.ok) throw new Error(`api said ${res.status}`)
        return res.json()
      })
      .then((data) => setSpecimens(data))
      .catch((err) => setError(err.message))
  }, [])

  return (
    <div>
      <h1>Specimen Log</h1>
      <AuthForm />
      {error && <p>Something went wrong: {error}</p>}
      <pre>{JSON.stringify(specimens, null, 2)}</pre>
    </div>
  )
}

export default App