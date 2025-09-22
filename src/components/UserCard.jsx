import React from 'react'

export default function UserCard({ user }) {
  return (
    <article className="user-card">
      <h3>{user.name}</h3>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Company:</strong> {user.company?.name ?? '—'}</p>

      <details>
        <summary>More</summary>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Website:</strong> {user.website}</p>
        <p><strong>Address:</strong> {user.address?.suite}, {user.address?.street}, {user.address?.city}</p>
      </details>
    </article>
  )
}