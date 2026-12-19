import Page from '../components/Page';
import site from '../data/site';
import Expertise from '../components/Expertise';
import { Engagements, ContactActions } from '../components/Contact';

export default function WorkWithMePage() {
  return (
    <Page
      title="Work with me"
      intro={site.uvp}
      seo={{
        title: 'Work with Jeffrey Almanzar | Software & AI Engineering',
        description:
          'Full-time engineering, fractional engineering, and consulting in software architecture, backend development, distributed systems, and AI engineering. Get in touch.',
        path: '/work-with-me',
      }}
    >
      <Engagements />
      <Expertise />
      <ContactActions />
    </Page>
  );
}
