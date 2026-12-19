import { roles } from '../data/experience';

function RoleCard({ role }) {
  return (
    <>
      {role.positions.map((p, i) => (
        <article key={p.title + p.dates} className="card role-card" id={i === 0 ? `role-${role.id}` : undefined}>
          <p className="label">
            {p.dates} · {p.location}
          </p>
          <h2 className="card__title">{role.org}</h2>
          <p className="card__summary">{p.title}</p>
          <p className="role-card__context">{role.context}</p>
          <ul className="role-card__highlights">
            {p.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </article>
      ))}
    </>
  );
}

export default function Experience() {
  return (
    <div className="cards">
      {roles.map((r) => (
        <RoleCard key={r.id} role={r} />
      ))}
    </div>
  );
}
