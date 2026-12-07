import { useState } from "react";
import { MailIcon, SmileyIcon, UsersIcon } from "./Icons";

function ProfileSidebar({ profile, onSaveProfile }) {
  // State to toggle between viewing profile and editing profile
  const [isEditing, setIsEditing] = useState(false);

  // State for the edit form inputs
  const [name, setName] = useState(profile.name);
  const [pronouns, setPronouns] = useState(profile.pronouns);
  const [email, setEmail] = useState(profile.email);

  function handleSave(e) {
    e.preventDefault();
    onSaveProfile({
      ...profile,
      name: name,
      pronouns: pronouns,
      email: email,
    });
    setIsEditing(false);
  }

  function handleCancel() {
    // Reset inputs back to current profile values
    setName(profile.name);
    setPronouns(profile.pronouns);
    setEmail(profile.email);
    setIsEditing(false);
  }

  return (
    <aside className="profile-sidebar">
      {/* Circular profile photo with small status icon */}
      <div className="avatar-wrapper">
        <img
          src={profile.avatar}
          alt={profile.name}
          className="profile-avatar"
        />
        <button
          type="button"
          className="status-btn"
          title="Set status"
          aria-label="Set status"
        >
          <SmileyIcon />
        </button>
      </div>

      {/* Show either the Edit Form or the Profile Info */}
      {isEditing ? (
        <form className="edit-profile-form" onSubmit={handleSave}>
          <label className="edit-label">
            Name
            <input
              type="text"
              className="edit-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="edit-label">
            Pronouns
            <input
              type="text"
              className="edit-input"
              value={pronouns}
              onChange={(e) => setPronouns(e.target.value)}
            />
          </label>

          <label className="edit-label">
            Email
            <input
              type="email"
              className="edit-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <div className="edit-buttons">
            <button type="submit" className="save-btn">
              Save
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="profile-details">
          <h1 className="profile-name">{profile.name}</h1>
          <p className="profile-username">
            {profile.username} · {profile.pronouns}
          </p>

          <button
            type="button"
            className="edit-profile-btn"
            onClick={() => setIsEditing(true)}
          >
            Edit profile
          </button>

          <div className="profile-stats">
            <UsersIcon />
            <span>
              <strong>{profile.followers}</strong> follower ·{" "}
              <strong>{profile.following}</strong> following
            </span>
          </div>

          <div className="profile-email">
            <MailIcon />
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </div>
        </div>
      )}
    </aside>
  );
}

export default ProfileSidebar;
