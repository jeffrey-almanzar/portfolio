import Page from '../components/Page';
import About from '../components/About';
import Credentials from '../components/Credentials';
import BuildInPublic from '../components/BuildInPublic';

export default function AboutPage() {
  return (
    <Page title="About" heading="Hi, I’m Jeffrey Almanzar.">
      <About />
      <Credentials />
      <BuildInPublic />
    </Page>
  );
}
