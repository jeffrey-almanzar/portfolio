import site from '../data/site';
import { SocialIcon, Arrow } from './Icons';

export default function BuildInPublic() {
  return (
    <section className="subsection" aria-labelledby="bip-title">
      <h2 id="bip-title" className="subsection__title">Building in public</h2>
      <p className="subsection__intro">
        I document what I learn as I build: software architecture, backend and AI engineering, and the trade-offs
        behind real projects. Follow along wherever you read.
      </p>
      <ul className="channels">
        {site.socials.map((s) => (
          <li key={s.id}>
            <a className="channel" href={s.href} target="_blank" rel="noopener noreferrer">
              <SocialIcon id={s.id} size={18} />
              <span className="channel__name">{s.label}</span>
              <span className="channel__handle">{s.handle}</span>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
