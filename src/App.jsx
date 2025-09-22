import React, { useEffect, useState } from 'react'
import axios from 'axios'
import UserList from './components/UserList'

export default function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError(null)

    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then((res) => {
        if (!cancelled) {
          setUsers(res.data)
          setLoading(false)
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error(err)
          setError('Failed to load users. Try again later.')
          setLoading(false)
        }
      })

    return () => {
      cancelled = true
    }
  }, [])

  const filtered = users.filter((u) =>
    u.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  return (
    <div className="app-root">
      <header>
        <h1>User Explorer</h1>
        <p className="subtitle">Fetch users, search, and view details — data flows App → UserList → UserCard</p>
      </header>

      <main>
        <div className="controls">
          <input
            placeholder="Search users by name..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search users by name"
          />
        </div>

        {loading ? (
          <div className="status">Loading users...</div>
        ) : error ? (
          <div className="status error">{error}</div>
        ) : (
          <>
            {filtered.length === 0 ? (
              <div className="status">No users match your search.</div>
            ) : (
              <UserList users={filtered} />
            )}
          </>
        )}
      </main>

      <footer>Built with ❤️ — JSONPlaceholder + axios + React</footer>
    </div>
  )
}