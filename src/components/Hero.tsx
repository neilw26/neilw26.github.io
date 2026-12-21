import { profile } from "../data/profile";
import { Arrow, Underline } from "./Doodles";
import Portrait from "./Portrait";
import type { Season } from "../season";

export default function Hero({ season }: { season: Season }) {
  return (
    <section id="top" className="hero">
      <p className="hello">hi there, I'm</p>

      <h1 className="name">
        <span className="name-first">
          Neil
          <Underline />
        </span>{" "}
        <span className="name-last">
          Warraich
          <Underline />
        </span>
      </h1>

      <p className="lede">{profile.summary}</p>

      <div className="hero-cta">
        <a href="#work" className="cta-main">
          see what I've made
        </a>
        <Arrow className="hero-arrow" />
      </div>

      <Portrait season={season} />
    </section>
  );
}
