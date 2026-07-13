import { useState } from "react";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="nav">
      <div className="left">
        <img src="logoandhero.png" alt="Logo" />
        <h3>ResumeIt</h3>
      </div>

      <div className="right">
        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><a href="#home">Home</a></li>
          <li><a href="#howto">How to Use</a></li>
          <li><a href="#contributors">Contributors</a></li>
        </ul>

        <a href="https://github.com/sushilvatane/Resumeit.git" id="git">
          <img src="githublogo_w.png" alt="GitHub" />
        </a>
      </div>
    </div>
  );
}

export default Nav;