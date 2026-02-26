# Lab 3.2 - User Profile with useEffect

This project implements `UserProfile` and a parent container for Lab 3.2.

- `UserProfile` uses `useState` for `user`, `loading`, and `error`.
- `useEffect` fetches user data from `https://jsonplaceholder.typicode.com/users/{userId}`
  when the component mounts and whenever `userId` changes.
- An `AbortController` is used to cancel the request in the cleanup function.
- The parent container manages `userId` state and renders buttons to switch users
  and pick a random user.

## How to run

In a terminal:

```bash
cd "c:\Users\1\Desktop\front end c\Lab_03\task2\user-profile"
npm install    # already run once, but safe to re-run
npm start
```

Then open `http://localhost:3000` in your browser.

