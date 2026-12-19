import site from '../data/site';

const photos = [
  {
    src: '/images/about.webp',
    alt: 'Jeffrey coding on a laptop at the Lehman Hacks hackathon',
    caption: 'Lehman Hacks, New York',
  },
  {
    src: '/images/amex-sunrise.webp',
    alt: 'Jeffrey working on a laptop at the American Express office in Sunrise, Florida',
    caption: 'American Express, Sunrise, FL',
  },
];

export default function About() {
  return (
    <div className="about">
      <div className="polaroids">
        {photos.map((p) => (
          <figure key={p.src} className="polaroid">
            <img src={p.src} alt={p.alt} width="800" height="800" />
            <figcaption>{p.caption}</figcaption>
          </figure>
        ))}
      </div>
      <p className="about__lead">
        I immigrated to the United States from the Dominican Republic at 19 with limited English.
      </p>
      <p>
        Through discipline, perseverance, and continuous learning, I earned an associate’s, a bachelor’s, and a
        master’s degree in computer science and built a career in software engineering.
      </p>
      <p>
        Today, I have 7+ years of experience, from leading client software implementations at RubyLaw to developing
        software for American Express services supporting approximately 10 million monthly transactions.
      </p>
      <p>
        Throughout my career, I’ve led end-to-end software implementations, improved system reliability and
        performance, and contributed to architectural decisions.
      </p>
      <p>{site.uvp}</p>
      <blockquote className="about__quote">
        <p>I believe AI should amplify engineering excellence, not replace it.</p>
      </blockquote>
    </div>
  );
}
