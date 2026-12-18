import Page from '../components/Page';
import Expertise from '../components/Expertise';
import { Engagements, ContactActions } from '../components/Contact';

export default function WorkWithMePage() {
  return (
    <Page
      title="Work with me"
      intro="Building, scaling or modernizing a product and need someone who can own the hard technical problems? Here’s how I can help."
    >
      <Engagements />
      <Expertise />
      <ContactActions />
    </Page>
  );
}
