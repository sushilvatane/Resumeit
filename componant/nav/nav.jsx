import { useState } from "react";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const baseUrl = import.meta.env.BASE_URL;

  return (
    <div className="nav">
      <div className="left">
        <img src={`${baseUrl}logoandhero.png`} alt="Logo" />
        <h3>ResumeIt</h3>
      </div>

      <div className="right">
        <button
          type="button"
          className="hamburger"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label="Toggle navigation"
        >
          ☰
        </button>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
          <li><a href="#howto" onClick={() => setMenuOpen(false)}>How to Use</a></li>
          <li><a href="#contributors" onClick={() => setMenuOpen(false)}>Contributors</a></li>
        </ul>

        <a
          href="https://github.com/sushilvatane/Resumeit.git"
          id="git"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View project on GitHub"
        >
          <img src={`${baseUrl}githublogo_w.png`} alt="GitHub" />
        </a>
      </div>
    </div>
  );
}

export default Nav;