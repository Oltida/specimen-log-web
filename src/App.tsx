import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import AuthForm from './AuthForm'
import { supabase } from './supabaseClient'

// reading the api address from the .env file
const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [specimens, setSpecimens] = useState<unknown>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    // on page load, check for a saved login, this is what survives a refresh
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })

    // keep session in sync whenever someone logs in or out
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
      }
    )

    // stop listening when the component goes away
    return () => listener.subscription.unsubscribe()
  }, [])

    useEffect(() => {
    // no login, no specimens
    if (!session) {
      setSpecimens(null)
      setError('')
      return
    }

    // send the token so the api knows who is asking
    fetch(`${API_URL}/specimens`, {
      headers: { Authorization: `Bearer ${session.access_token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`api said ${res.status}`)
        return res.json()
      })
      .then((data) => setSpecimens(data))
      .catch((err) => setError(err.message))
  }, [session])

  async function handleLogOut() {
    await supabase.auth.signOut()
  }

  return (
    <div>
      <h1>Specimen Log</h1>
      {session ? (
        <div>
          <p>Logged in as {session.user.email}</p>
          <button onClick={handleLogOut}>Log out</button>
        </div>
      ) : (
        <AuthForm />
      )}
      {error && <p>Something went wrong: {error}</p>}
            {session ? (
        <pre>{JSON.stringify(specimens, null, 2)}</pre>
      ) : (
        <p>Log in to see your specimens.</p>
      )}
    </div>
  )
}

export default App