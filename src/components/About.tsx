import { profile } from "../data/profile";

export default function About() {
  return (
    <section id="about" className="section about">
      <h2 className="section-title">About</h2>
      <p className="section-subtitle">A short introduction</p>

      <p className="about-text about-text-centered">{profile.summary}</p>
    </section>
  );
}
