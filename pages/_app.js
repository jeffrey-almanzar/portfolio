import '../styles/globals.css';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';
import { Newsreader, Hanken_Grotesk, JetBrains_Mono } from 'next/font/google';

import Layout from '../components/Layout';
import site from '../data/site';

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

const title = `${site.name} | ${site.role}: Software Architecture, Backend & AI`;

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content={site.description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={site.url} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={site.description} />
        <meta property="og:image" content={`${site.url}/images/headshot.webp`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:site" content="@JeffAlmanzar" />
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
