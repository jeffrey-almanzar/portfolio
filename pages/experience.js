import Page from '../components/Page';
import Experience from '../components/Experience';

export default function ExperiencePage() {
  return (
    <Page
      title="Experience"
      intro="7+ years building reliable software that scales."
      seo={{
        title: 'Software Engineering Experience | Jeffrey Almanzar',
        description:
          'Experience at American Express, RubyLaw and Schoology: Digital Wallet features, service reliability, performance optimization and client implementations.',
        path: '/experience',
      }}
    >
      <Experience />
    </Page>
  );
}
