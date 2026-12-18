import Page from '../components/Page';
import Work from '../components/Work';

export default function ProjectsPage() {
  return (
    <Page
      title="Projects"
      intro="Systems I designed and built end to end, from architecture to deployment. Each repository includes the design decisions, trade-offs and test results."
    >
      <Work />
    </Page>
  );
}
