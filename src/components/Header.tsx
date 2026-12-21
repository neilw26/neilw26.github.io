import ThemeToggle from "./ThemeToggle";
import { GitHubIcon, LinkedInIcon, XIcon } from "./ThemeIcons";
import { profile } from "../data/profile";

export default function Header() {
  return (
    <header className="site-header">
      <a href="#top" className="signature" aria-label="Back to top">
        Neil W.
      </a>

      <nav className="nav-links" aria-label="Primary">
        <a href="#work">work</a>
        <a href="#toolbox">toolbox</a>
        <a
          className="nav-ext"
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <LinkedInIcon />
        </a>
        <a
          className="nav-ext"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <GitHubIcon />
        </a>
        <a
          className="nav-ext"
          href={profile.x}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="X (Twitter)"
        >
          <XIcon />
        </a>
      </nav>

      <ThemeToggle />
    </header>
  );
}
