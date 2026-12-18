import projects from '../data/projects';
import { Arrow } from './Icons';

function ProjectCard({ project }) {
  return (
    <article className="card project-card" id={project.id}>
      <p className="label">{project.pillars.join(' · ')}</p>
      <h2 className="card__title">{project.title}</h2>
      <p className="card__summary">{project.summary}</p>

      <div className="project-card__details">
        <div>
          <h3 className="label">Problem</h3>
          <p>{project.problem}</p>
        </div>
        <div>
          <h3 className="label">Approach</h3>
          <p>{project.approach}</p>
        </div>
      </div>

      <ul className="project-card__stack" aria-label="Technologies">
        {project.stack.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <a className="project-card__link" href={project.repo} target="_blank" rel="noopener noreferrer">
        Read the case study on GitHub <Arrow />
      </a>
    </article>
  );
}

export default function Work() {
  return (
    <div className="cards">
      {projects.map((p) => (
        <ProjectCard key={p.id} project={p} />
      ))}
    </div>
  );
}
