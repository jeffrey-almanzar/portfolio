import { education, honors } from '../data/experience';

export default function Credentials() {
  return (
    <div className="credentials">
      <div>
        <h2 className="label">Education</h2>
        <ul className="credentials__list">
          {education.map((e) => (
            <li key={e.credential}>
              <span className="credentials__primary">{e.credential}</span>
              <span className="credentials__secondary">
                {e.school} · {e.dates}
              </span>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h2 className="label">Honors</h2>
        <ul className="credentials__list">
          {honors.map((h) => (
            <li key={h}>
              <span className="credentials__primary">{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
