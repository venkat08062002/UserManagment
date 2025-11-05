import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function SearchUser() {
  const { name } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/user/search/${name}`);
        setUser(res.data);
        setError("");
      } catch (err) {
        setUser(null);
        setError("User not found");
      }
    };

    fetchUser();
  }, [name]);

  return (
    <div className="container mt-4">
      <h2>Search Result for: "{name}"</h2>
      {error && <p className="text-danger">{error}</p>}
      {user && (
        <div className="card p-4 mt-3 shadow">
          <h4>{user.name}</h4>
          <p><strong>Username:</strong> {user.username}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <Link to={`/viewuser/${user.id}`} className="btn btn-primary mt-2">
            View User
          </Link>
        </div>
      )}
    </div>
  );
}
