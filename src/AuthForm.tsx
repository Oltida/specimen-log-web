import { useState } from 'react'
import { supabase } from './supabaseClient'

function AuthForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  async function handleSignUp() {
    // makes a new account in supabase auth
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Account created!')
  }

  async function handleLogIn() {
    // checks the email and password, supabase gives back a session
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) setMessage(error.message)
    else setMessage('Logged in!')
  }

  return (
    <div>
      <h2>Sign up or log in</h2>
      <input
        type="email"
        placeholder="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleSignUp}>Sign up</button>
      <button onClick={handleLogIn}>Log in</button>
      {message && <p>{message}</p>}
    </div>
  )
}

export default AuthForm