import { useRouter } from 'next/router';
import Footer from './Footer';
import ScrollProgress from './ScrollProgress';

export default function Layout({ children }) {
  // The homepage is a single quiet screen, so it has no footer.
  const isHome = useRouter().pathname === '/';

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      {!isHome && <ScrollProgress />}
      <main id="main">{children}</main>
      {!isHome && <Footer />}
    </>
  );
}
