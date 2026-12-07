import {
  BookIcon,
  GitHubLogo,
  InboxIcon,
  IssueIcon,
  MenuIcon,
  PackageIcon,
  PlusIcon,
  ProjectIcon,
  PullRequestIcon,
  RepoIcon,
  SearchIcon,
  StarIcon,
} from "./Icons";

function Navbar({ username, avatar, activeTab, onTabChange, repoCount, starCount }) {
  // List of navigation tabs shown below the top bar
  const tabs = [
    { name: "Overview", icon: <BookIcon /> },
    { name: "Repositories", icon: <RepoIcon />, count: repoCount },
    { name: "Projects", icon: <ProjectIcon /> },
    { name: "Packages", icon: <PackageIcon /> },
    { name: "Stars", icon: <StarIcon />, count: starCount },
  ];

  return (
    <header className="navbar">
      {/* Top row: Logo, Username, Search, and Action Icons */}
      <div className="navbar-top">
        <div className="navbar-left">
          <button className="icon-box-btn" type="button" aria-label="Open menu">
            <MenuIcon />
          </button>

          <a
            href="#overview"
            className="github-logo-link"
            onClick={(e) => {
              e.preventDefault();
              onTabChange("Overview");
            }}
          >
            <GitHubLogo />
          </a>

          <span className="navbar-username">{username}</span>
        </div>

        <div className="navbar-right">
          <div className="search-box">
            <SearchIcon />
            <span className="search-text">
              Type <kbd>/</kbd> to search
            </span>
          </div>

          <button className="icon-box-btn" type="button" aria-label="Create new">
            <PlusIcon />
          </button>
          <button className="icon-box-btn" type="button" aria-label="Issues">
            <IssueIcon />
          </button>
          <button className="icon-box-btn" type="button" aria-label="Pull requests">
            <PullRequestIcon />
          </button>
          <button className="icon-box-btn" type="button" aria-label="Inbox">
            <InboxIcon />
          </button>

          <img src={avatar} alt={username} className="navbar-avatar" />
        </div>
      </div>

      {/* Bottom row: Profile Navigation Tabs */}
      <nav className="navbar-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            type="button"
            className={activeTab === tab.name ? "tab-btn active" : "tab-btn"}
            onClick={() => onTabChange(tab.name)}
          >
            <span className="tab-icon">{tab.icon}</span>
            <span>{tab.name}</span>
            {tab.count !== undefined && (
              <span className="tab-count">{tab.count}</span>
            )}
          </button>
        ))}
      </nav>
    </header>
  );
}

export default Navbar;
