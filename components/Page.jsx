import SiteNav from './SiteNav';
import Seo from './Seo';

// Shared shell for inner pages: metadata, nav row, serif title, optional intro, content.
export default function Page({ title, heading, intro, seo, children }) {
  return (
    <div className="container page">
      <Seo {...seo} />
      <SiteNav />
      <h1 className="page__title">{heading || title}</h1>
      {intro && <p className="page__intro">{intro}</p>}
      {children}
    </div>
  );
}
