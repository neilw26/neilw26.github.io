import Header from "./components/Header";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import SeasonalSky from "./components/SeasonalSky";
import useReveal from "./hooks/useReveal";
import { profile } from "./data/profile";
import { currentSeason } from "./season";
import "./styles/global.css";

export default function App() {
  useReveal();
  const season = currentSeason();

  return (
    <>
      <SeasonalSky season={season} />
      <Header />
      <main>
        <Hero season={season} />
        <Projects />
        <Skills />
      </main>
      <footer className="site-footer">
        <p className="footer-note">thanks for stopping by</p>
        <p className="footer-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span aria-hidden="true">·</span>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <span aria-hidden="true">·</span>
          <a href={profile.x} target="_blank" rel="noopener noreferrer">
            X
          </a>
          <span className="footer-sep footer-sep-copy" aria-hidden="true">·</span>
          <span className="footer-copy">© {new Date().getFullYear()} {profile.name}</span>
        </p>
      </footer>
    </>
  );
}
