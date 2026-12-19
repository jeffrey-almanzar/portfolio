import fs from 'fs';
import matter from 'gray-matter';
import Link from 'next/link';
import Page from '../../components/Page';

export default function Articles({ posts }) {
  return (
    <Page title="Articles" seo={{ title: 'Articles | Jeffrey Almanzar', description: 'Articles.', path: '/articles', noindex: true }}>
      <ul className="article-list">
        {posts.map(({ slug, frontmatter }) => (
          <li key={slug}>
            <Link href={`/articles/${slug}`}>
              <span className="article-list__title">{frontmatter.title}</span>
              <span className="article-list__meta">
                {frontmatter.date}
                {frontmatter.category && ` · ${frontmatter.category}`}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Page>
  );
}

export async function getStaticProps() {
  const files = fs.readdirSync('articles');
  const posts = files
    .map((fileName) => {
      const { data: frontmatter } = matter(fs.readFileSync(`articles/${fileName}`, 'utf-8'));
      return { slug: fileName.replace('.md', ''), frontmatter };
    })
    .sort((a, b) => String(b.frontmatter.date).localeCompare(String(a.frontmatter.date)));
  return { props: { posts } };
}
