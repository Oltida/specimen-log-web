import { useEffect, useState } from 'react'
import type { Session } from '@supabase/supabase-js'
import AuthForm from './AuthForm'
import AddSpecimenForm from './AddSpecimenForm'
import { supabase } from './supabaseClient'

const API_URL = import.meta.env.VITE_API_URL

function App() {
  const [session, setSession] = useState<Session | null>(null)
  const [specimens, setSpecimens] = useState<unknown>(null)
  const [error, setError] = useState('')
  // adding one to this makes the list load again
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
    })

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession)
      }
    )

    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!session) {
      setSpecimens(null)
      setError('')
      return
    }

    fetch(`${API_URL}/specimens`, {
      headers: { Authorization: `Bearer ${session.access_token}` },
    })
      .then((res) => {
        if (!res.ok) throw new Error(`api said ${res.status}`)
        return res.json()
      })
      .then((data) => setSpecimens(data))
      .catch((err) => setError(err.message))
  }, [session, refresh])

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
          <AddSpecimenForm
            session={session}
            onAdded={() => setRefresh(refresh + 1)}
          />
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