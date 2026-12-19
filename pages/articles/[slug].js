import fs from 'fs';
import matter from 'gray-matter';
import md from 'markdown-it';
import Page from '../../components/Page';

export default function Post({ slug, frontmatter, content }) {
  const { title, category, date } = frontmatter;

  return (
    <Page
      title={title}
      intro={[date, category].filter(Boolean).join(' · ')}
      seo={{ title: `${title} | Jeffrey Almanzar`, description: title, path: `/articles/${slug}`, noindex: true }}
    >
      <div className="prose article__body" dangerouslySetInnerHTML={{ __html: md().render(content) }} />
    </Page>
  );
}

export async function getStaticPaths() {
  const files = fs.readdirSync('articles');
  const paths = files.map((fileName) => ({ params: { slug: fileName.replace('.md', '') } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params: { slug } }) {
  const file = fs.readFileSync(`articles/${slug}.md`, 'utf-8');
  const { data: frontmatter, content } = matter(file);
  return { props: { slug, frontmatter, content } };
}
