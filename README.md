# User Explorer App

A small React + Vite app that fetches users from JSONPlaceholder (https://jsonplaceholder.typicode.com/users) using axios and demonstrates useState, useEffect, conditional rendering, and prop drilling.

## How to run

1. Clone repo & install dependencies
```bash
npm install
npm run dev
```

2. Open http://localhost:5173

## Concepts
- useState for users, loading, error and search query
- useEffect + axios for data fetching
- Conditional rendering for loading/error/empty states
- Prop drilling: App → UserList → UserCard
