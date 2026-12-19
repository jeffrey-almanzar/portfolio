import SiteNav from './SiteNav';
import site from '../data/site';

export default function Hero() {
  return (
    <header className="hero">
      <div className="container hero__inner">
        <img
          className="hero__photo"
          src="/images/headshot.webp"
          alt="Jeffrey Almanzar, smiling"
          width="400"
          height="400"
          fetchPriority="high"
        />
        <h1 className="hero__intro">
          <span className="hero__hello">Hi, I’m Jeffrey Almanzar.</span>{' '}
          <span className="hero__bio">
            I’m a senior software engineer based in Miami, FL, focused on software architecture, backend, and AI
            engineering, with 7+ years of experience and an MS in Computer Science.
          </span>
        </h1>
        <p className="hero__intro hero__more">{site.uvp}</p>
        <SiteNav variant="home" />
      </div>
    </header>
  );
}
