// Reusable card component to display a single repository

function RepoCard({ repo }) {
  return (
    <div className="repo-card">
      <div className="repo-card-header">
        <a
          href={`#${repo.name}`}
          className="repo-name"
          onClick={(e) => e.preventDefault()}
        >
          {repo.name}
        </a>
        <span className="repo-badge">{repo.visibility}</span>
      </div>

      {/* Show description only if it is not empty */}
      {repo.description && (
        <p className="repo-description">{repo.description}</p>
      )}

      <div className="repo-footer">
        <span
          className="language-dot"
          style={{ backgroundColor: repo.languageColor }}
        ></span>
        <span className="language-name">{repo.language}</span>
      </div>
    </div>
  );
}

export default RepoCard;
