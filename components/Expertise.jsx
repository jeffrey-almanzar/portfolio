const areas = [
  {
    title: 'Software Architecture',
    body: 'Systems that stay simple as they grow. I design for scale, failure and change, and write down the trade-offs so the next engineer knows why.',
    topics: ['System design', 'Distributed systems', 'Event-driven architecture', 'Microservices & modular monoliths', 'Reliability & fault tolerance'],
  },
  {
    title: 'Backend Engineering',
    body: 'Production-ready services: clear APIs, sound data models, security built in from the start, and the tests, load tests and observability to trust them under real traffic.',
    topics: ['REST, gRPC & GraphQL APIs', 'PostgreSQL & data modeling', 'Kafka, Temporal & queues', 'Performance & caching', 'Security & authentication', 'AWS, Terraform & Kubernetes'],
  },
  {
    title: 'AI Engineering',
    body: 'AI features you can trust: grounded in sources, measured with evaluations, and cheap enough to run. Plus agentic workflows that speed teams up.',
    topics: ['AI agents & LangGraph', 'RAG with pgvector', 'Claude, OpenAI & local models', 'MCP', 'Evals & LLM observability'],
  },
];

export default function Expertise() {
  return (
    <section className="subsection" aria-labelledby="expertise-title">
      <h2 id="expertise-title" className="subsection__title">What I work on</h2>
      <p className="subsection__intro">
        Three areas, one standard: software that is easy to change, reliable in production, and measured rather than
        assumed.
      </p>
      <div className="areas">
        {areas.map((area) => (
          <article key={area.title} className="area">
            <h3 className="area__title">{area.title}</h3>
            <p className="area__body">{area.body}</p>
            <p className="area__topics">{area.topics.join(' · ')}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
