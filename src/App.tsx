import React, { useEffect, useState } from 'react';
import './App.css';

type User = {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
};

type UserProfileProps = {
  userId: number;
};

const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    const fetchUser = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`,
          { signal }
        );

        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        const data: User = await response.json();
        setUser(data);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          // Fetch was aborted; no need to update state.
          return;
        }
        setError((err as Error).message);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();

    // userId is in the dependency array so that we refetch
    // data whenever the selected user changes.
    return () => {
      controller.abort();
    };
  }, [userId]);

  const handleRefresh = () => {
    // Parent component will change userId; this component just shows data.
  };

  if (loading) {
    return <p className="status">Loading...</p>;
  }

  if (error) {
    return <p className="status error">Error: {error}</p>;
  }

  if (!user) {
    return <p className="status">No user loaded.</p>;
  }

  return (
    <div className="user-card">
      <h2>{user.name}</h2>
      <p>Email: {user.email}</p>
      <p>Phone: {user.phone}</p>
      <p>Website: {user.website}</p>
      <button onClick={handleRefresh} disabled>
        Refresh (handled by parent)
      </button>
    </div>
  );
};

const UserProfileContainer: React.FC = () => {
  const [userId, setUserId] = useState<number>(1);

  const handleRandomUser = () => {
    const randomId = Math.floor(Math.random() * 10) + 1;
    setUserId(randomId);
  };

  return (
    <div className="user-profile-container">
      <h1>Lab 3.2 - User Profile</h1>
      <div className="controls">
        <button onClick={() => setUserId(1)}>User 1</button>
        <button onClick={() => setUserId(2)}>User 2</button>
        <button onClick={() => setUserId(3)}>User 3</button>
        <button onClick={handleRandomUser}>Random user (1-10)</button>
      </div>
      <p className="current-user">Current userId: {userId}</p>
      <UserProfile userId={userId} />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <UserProfileContainer />
    </div>
  );
}

export default App;
