import '../styles/globals.css';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import { Newsreader, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';

import Layout from '../components/Layout';

const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  axes: ['opsz'],
  display: 'swap',
});

const sans = Hanken_Grotesk({
  subsets: ['latin'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  display: 'swap',
});

export default function App({ Component, pageProps }) {
  return (
    <>
      {/* Page-specific metadata lives in components/Seo.jsx. */}
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFFFFF" />
      </Head>
      <style jsx global>{`
        :root {
          --font-serif: ${serif.style.fontFamily};
          --font-sans: ${sans.style.fontFamily};
          --font-mono: ${mono.style.fontFamily};
        }
      `}</style>
      <MotionConfig reducedMotion="user">
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </MotionConfig>
    </>
  );
}
