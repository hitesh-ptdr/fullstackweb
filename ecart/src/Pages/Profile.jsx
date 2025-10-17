import React from "react";
import { useAuth } from "../Context/AuthContext";
import "./Profile.css";

const Profile = () => {
  const { user } = useAuth();

  if (!user) return <p style={{ textAlign: "center" }}>Please login to view profile.</p>;

  const initial = user.name ? user.name[0].toUpperCase() : "U";

  return (
    <div className="container">
      <div className="profile-card">
        <div className="avatar">{initial}</div>
        <h2>{user.name}</h2>
        <p><strong>Email:</strong> {user.email}</p>
      </div>
    </div>
  );
};

export default Profile;
