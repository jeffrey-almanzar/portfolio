import site from '../data/site';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <ul className="site-footer__links">
          {site.socials.map((s) => (
            <li key={s.id}>
              <a href={s.href} target="_blank" rel="noopener noreferrer">
                {s.label}
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`}>Email</a>
          </li>
        </ul>
        <p>© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
