import site from '../data/site';

const engagements = [
  {
    title: 'Full-time roles.',
    body: 'Senior engineering roles in backend, platform and AI engineering, on teams that care how software is built.',
  },
  {
    title: 'Fractional engineering.',
    body: 'Senior engineering capacity for teams that need architecture and delivery without a full-time hire.',
  },
  {
    title: 'Consulting & advisory.',
    body: 'Architecture reviews, AI system design and technical guidance for founders and engineering leaders.',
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
      <p className="subsection__intro">Tell me what you’re building and where you need help.</p>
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
