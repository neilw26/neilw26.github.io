import type { CSSProperties, PointerEvent } from "react";
import { projects, type Project } from "../data/projects";
import { Squiggle } from "./Doodles";

const tilts = [-1.6, 1.2, -0.7, 1.7, -1.1, 0.8];

function handleMove(e: PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  el.style.setProperty("--tilt-x", `${(-y * 6).toFixed(2)}deg`);
  el.style.setProperty("--tilt-y", `${(x * 6).toFixed(2)}deg`);
}

function handleLeave(e: PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--tilt-x", "0deg");
  e.currentTarget.style.setProperty("--tilt-y", "0deg");
}

function Polaroid({ project, index }: { project: Project; index: number }) {
  const style = {
    "--rot": `${tilts[index % tilts.length]}deg`,
    transitionDelay: `${(index % 2) * 110}ms`,
  } as CSSProperties;

  const body = (
    <>
      <span className="tape" aria-hidden="true" />
      <div className="photo">
        <img src={project.image} alt={`Screenshot of ${project.title}`} loading="lazy" />
      </div>
      <div className="caption">
        <span className="caption-date">{project.date}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.tags?.length ? (
          <ul className="stamps" aria-label="Built with">
            {project.tags.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </ul>
        ) : null}
        {project.link ? <span className="caption-link">take a look →</span> : null}
      </div>
    </>
  );

  const shared = {
    className: "polaroid",
    style,
    "data-reveal": true,
    onPointerMove: handleMove,
    onPointerLeave: handleLeave,
  };

  return project.link ? (
    <a href={project.link} target="_blank" rel="noopener noreferrer" {...shared}>
      {body}
    </a>
  ) : (
    <article {...shared}>{body}</article>
  );
}

export default function Projects() {
  return (
    <section id="work" className="section">
      <div className="section-head" data-reveal>
        <span className="section-num">01</span>
        <h2 className="section-title">
          Things I've made
          <Squiggle />
        </h2>
        <p className="section-note">a few favorites, pinned to the wall</p>
      </div>

      <div className="wall">
        {projects.map((project, index) => (
          <Polaroid key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
