import { useState } from 'react'
import type { FormEvent } from 'react'
import type { Session } from '@supabase/supabase-js'

const API_URL = import.meta.env.VITE_API_URL

type Props = {
  session: Session
  onAdded: () => void
}

function AddSpecimenForm({ session, onAdded }: Props) {
  const [speciesName, setSpeciesName] = useState('')
  const [category, setCategory] = useState('plant')
  const [rarity, setRarity] = useState('common')
  const [habitat, setHabitat] = useState('')
  const [dateFound, setDateFound] = useState('')
  const [notes, setNotes] = useState('')
  const [message, setMessage] = useState('')

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setMessage('')

    const body: Record<string, string> = {
      species_name: speciesName,
      category,
      rarity,
    }
    if (habitat) body.habitat = habitat
    if (dateFound) body.date_found = dateFound
    if (notes) body.notes = notes

    const res = await fetch(`${API_URL}/specimens`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.access_token}`,
      },
      body: JSON.stringify(body),
    })

    if (!res.ok) {
      const errBody = await res.json().catch(() => null)
      setMessage(errBody?.error ?? `api said ${res.status}`)
      return
    }

    setSpeciesName('')
    setHabitat('')
    setDateFound('')
    setNotes('')
    onAdded()
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add a specimen</h2>
      <input
        placeholder="species name"
        value={speciesName}
        onChange={(e) => setSpeciesName(e.target.value)}
        required
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="plant">plant</option>
        <option value="insect">insect</option>
        <option value="bird">bird</option>
        <option value="fungi">fungi</option>
      </select>
      <select value={rarity} onChange={(e) => setRarity(e.target.value)}>
        <option value="common">common</option>
        <option value="uncommon">uncommon</option>
        <option value="rare">rare</option>
      </select>
      <input
        placeholder="habitat"
        value={habitat}
        onChange={(e) => setHabitat(e.target.value)}
      />
      <input
        type="date"
        value={dateFound}
        onChange={(e) => setDateFound(e.target.value)}
      />
      <input
        placeholder="notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />
      <button type="submit">Add</button>
      {message && <p>{message}</p>}
    </form>
  )
}

export default AddSpecimenForm