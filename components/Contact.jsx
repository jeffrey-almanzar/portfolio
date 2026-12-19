import site from '../data/site';

const engagements = [
  {
    title: 'Full-time engineering.',
    body: 'Senior software engineering roles focused on software architecture, backend development, distributed systems, and AI engineering.',
  },
  {
    title: 'Fractional engineering.',
    body: 'Hands-on senior engineering expertise for teams that need additional technical capacity, architectural guidance, or ownership of specific engineering initiatives.',
  },
  {
    title: 'Consulting & advisory.',
    body: 'Software architecture reviews, AI integration, technical problem-solving, and engineering guidance.',
  },
];

export function Engagements() {
  return (
    <ul className="engagements">
      {engagements.map((e) => (
        <li key={e.title}>
          <span className="inline-label">{e.title}</span> {e.body}
        </li>
      ))}
    </ul>
  );
}

export function ContactActions() {
  return (
    <section className="subsection" aria-labelledby="contact-title">
      <h2 id="contact-title" className="subsection__title">Get in touch</h2>
      <p className="subsection__intro">
        I’d love to learn more about what you’re building and the technical challenges you’re looking to solve.
      </p>
      <div className="contact__actions">
        <a className="button" href={`mailto:${site.email}`}>
          Email me
        </a>
        <a
          className="button button--ghost"
          href={site.socials.find((s) => s.id === 'linkedin').href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Connect on LinkedIn
        </a>
      </div>
      <p className="contact__email">{site.email}</p>
    </section>
  );
}
