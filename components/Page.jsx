import Head from 'next/head';
import SiteNav from './SiteNav';
import site from '../data/site';

// Shared shell for inner pages: nav row, serif title, optional intro, content.
export default function Page({ title, heading, intro, children }) {
  return (
    <div className="container page">
      <Head>
        <title>{`${title} | ${site.name}`}</title>
      </Head>
      <SiteNav />
      <h1 className="page__title">{heading || title}</h1>
      {intro && <p className="page__intro">{intro}</p>}
      {children}
    </div>
  );
}
