import Page from '../components/Page';
import About from '../components/About';
import Credentials from '../components/Credentials';
import BuildInPublic from '../components/BuildInPublic';

export default function AboutPage() {
  return (
    <Page
      title="About"
      heading="Hi, I’m Jeffrey Almanzar."
      seo={{
        title: 'About Jeffrey Almanzar | Software Engineer',
        description:
          'Jeffrey Almanzar immigrated from the Dominican Republic at 19 and built a 7+ year software engineering career, including at American Express. Education and honors.',
        path: '/about',
      }}
    >
      <About />
      <Credentials />
      <BuildInPublic />
    </Page>
  );
}
