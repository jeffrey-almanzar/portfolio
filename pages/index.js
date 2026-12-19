import Hero from '../components/Hero';
import Seo from '../components/Seo';
import site from '../data/site';

// Person structured data: only verified facts and existing profile links.
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  url: `${site.url}/`,
  image: `${site.url}/images/headshot.webp`,
  jobTitle: site.role,
  description: site.uvp,
  email: `mailto:${site.email}`,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Miami',
    addressRegion: 'FL',
    addressCountry: 'US',
  },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Florida International University' },
    { '@type': 'CollegeOrUniversity', name: 'Lehman College, CUNY' },
    { '@type': 'CollegeOrUniversity', name: 'Bronx Community College, CUNY' },
  ],
  knowsAbout: [
    'Software Architecture',
    'System Design',
    'Backend Engineering',
    'Distributed Systems',
    'AI Engineering',
    'Software Development',
  ],
  sameAs: site.socials.map((s) => s.href),
};

export default function Home() {
  return (
    <>
      <Seo
        title="Jeffrey Almanzar | Senior Software Engineer"
        description="Senior Software Engineer with 7+ years of experience in software architecture, backend development, distributed systems, and AI engineering. Based in Miami, FL."
        path="/"
        jsonLd={personJsonLd}
      />
      <Hero />
    </>
  );
}
