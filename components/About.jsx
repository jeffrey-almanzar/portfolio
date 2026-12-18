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
      <p className="about__lead">I immigrated to the United States at 19 with limited English.</p>
      <p>
        Through discipline, perseverance and continuous learning, I earned an associate’s, a bachelor’s and a
        master’s in computer science, and built seven years of professional engineering experience: from shipping
        client platforms at RubyLaw to building enterprise software at American Express that supports about 10
        million transactions a month.
      </p>
      <p>
        Writing code is getting easier. Engineering well isn’t. Teams building, scaling and modernizing products are
        under pressure to deliver faster, and reliability, maintainability and sound design are usually what gives. I
        help teams solve complex technical problems, cut unnecessary complexity, make systems more reliable and move
        faster with AI, without lowering the bar.
      </p>
      <blockquote className="about__quote">
        <p>AI should amplify engineering excellence, not replace it.</p>
      </blockquote>
    </div>
  );
}
