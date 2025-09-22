import React from 'react'
import UserCard from './UserCard'

export default function UserList({ users }) {
  return (
    <section className="user-list">
      {users.map((u) => (
        <UserCard key={u.id} user={u} />
      ))}
    </section>
  )
}