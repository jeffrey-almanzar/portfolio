import SiteNav from './SiteNav';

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
            I’m a senior software engineer focused on architecture, backend and AI, formerly at American Express. I
            help teams build better software, not just more software. I live in Miami, FL.
          </span>
        </h1>
        <SiteNav variant="home" />
      </div>
    </header>
  );
}
