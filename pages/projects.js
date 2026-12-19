import Page from '../components/Page';
import Work from '../components/Work';

export default function ProjectsPage() {
  return (
    <Page
      title="Projects"
      intro="A collection of personal engineering projects exploring software architecture, backend engineering, distributed systems, and AI. Each project includes the implementation, architectural decisions, and engineering trade-offs."
      seo={{
        title: 'Backend & AI Engineering Projects | Jeffrey Almanzar',
        description:
          'Independent projects in backend, distributed systems and AI: a research agent, Temporal workflows, event-driven payments in Go, and RAG assistants.',
        path: '/projects',
      }}
    >
      <Work />
    </Page>
  );
}
