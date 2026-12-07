import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import ProfileSidebar from "./components/ProfileSidebar";
import RepoCard from "./components/RepoCard";
import {
  allRepositories,
  initialProfile,
  popularRepositories,
  starredRepositories,
} from "./data/profileData";

function App() {
  // State to track which tab is currently selected
  const [activeTab, setActiveTab] = useState("Overview");

  // State to show or hide the top blue achievement banner
  const [showBanner, setShowBanner] = useState(true);

  // State to store profile info (can be updated using "Edit profile")
  const [profile, setProfile] = useState(initialProfile);

  // State for the search input inside the Repositories tab
  const [repoSearch, setRepoSearch] = useState("");

  // Filter repositories when typing in the Repositories tab search bar
  const filteredRepos = allRepositories.filter((repo) =>
    repo.name.toLowerCase().includes(repoSearch.toLowerCase())
  );

  return (
    <div className="app">
      <Navbar
        username={profile.username}
        avatar={profile.avatar}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        repoCount={allRepositories.length}
        starCount={starredRepositories.length}
      />

      <main className="main-container">
        <ProfileSidebar profile={profile} onSaveProfile={setProfile} />

        <section className="content-area">
          {/* Overview Tab (matches the reference screenshot) */}
          {activeTab === "Overview" && (
            <div>
              {showBanner && (
                <div className="achievement-banner">
                  <p>
                    You unlocked new Achievements with private contributions!
                    Show them off by including private contributions in your
                    Profile in{" "}
                    <a href="#settings" onClick={(e) => e.preventDefault()}>
                      settings
                    </a>
                    .
                  </p>
                  <button
                    type="button"
                    className="banner-close-btn"
                    onClick={() => setShowBanner(false)}
                    aria-label="Dismiss notice"
                  >
                    ×
                  </button>
                </div>
              )}

              <div className="section-header">
                <h2 className="section-title">Popular repositories</h2>
                <a
                  href="#customize"
                  className="customize-link"
                  onClick={(e) => e.preventDefault()}
                >
                  Customize your pins
                </a>
              </div>

              <div className="repo-grid">
                {popularRepositories.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            </div>
          )}

          {/* Repositories Tab */}
          {activeTab === "Repositories" && (
            <div>
              <div className="repo-search-bar">
                <input
                  type="text"
                  placeholder="Find a repository..."
                  value={repoSearch}
                  onChange={(e) => setRepoSearch(e.target.value)}
                  className="repo-search-input"
                />
              </div>

              <div className="repo-list">
                {filteredRepos.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            </div>
          )}

          {/* Projects Tab */}
          {activeTab === "Projects" && (
            <div className="empty-tab-box">
              <h3>No open projects</h3>
              <p>Projects created by {profile.username} will appear here.</p>
            </div>
          )}

          {/* Packages Tab */}
          {activeTab === "Packages" && (
            <div className="empty-tab-box">
              <h3>No packages published</h3>
              <p>Packages published by {profile.username} will appear here.</p>
            </div>
          )}

          {/* Stars Tab */}
          {activeTab === "Stars" && (
            <div>
              <div className="section-header">
                <h2 className="section-title">Starred repositories</h2>
              </div>
              <div className="repo-list">
                {starredRepositories.map((repo) => (
                  <RepoCard key={repo.id} repo={repo} />
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
