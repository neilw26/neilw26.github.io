import { skillGroups } from "../data/profile";
import { Squiggle } from "./Doodles";

export default function Skills() {
  return (
    <section id="toolbox" className="section">
      <div className="section-head" data-reveal>
        <span className="section-num">02</span>
        <h2 className="section-title">
          The toolbox
          <Squiggle />
        </h2>
        <p className="section-note">what I reach for day to day</p>
      </div>

      <div className="toolbox">
        {skillGroups.map((group, i) => (
          <article
            className="index-card"
            key={group.label}
            data-reveal
            style={{ transitionDelay: `${i * 90}ms` }}
          >
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
