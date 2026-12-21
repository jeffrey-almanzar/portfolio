import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import SiteNav from './SiteNav';

// The player's code loads in the background once the homepage is idle, so the
// first paint stays light. The video file itself is only fetched on play.
const IntroVideo = dynamic(() => import('./IntroVideo'), { ssr: false });

function PlayIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
      <path d="M3 1.5v9l7.5-4.5z" fill="currentColor" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true" focusable="false">
      <path d="M3 3l12 12M15 3L3 15" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export default function Hero() {
  const dialogRef = useRef(null);
  const videoRef = useRef(null);
  const [playerMounted, setPlayerMounted] = useState(false);
  const [autoPlay, setAutoPlay] = useState(false);

  // Mount the player inside the closed dialog once the page is idle.
  useEffect(() => {
    const mount = () => setPlayerMounted(true);
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(mount, { timeout: 2000 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(mount, 1000);
    return () => window.clearTimeout(id);
  }, []);

  // Pause whenever the dialog closes (Escape, ✕ or backdrop).
  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => videoRef.current?.pause();
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const openVideo = () => {
    dialogRef.current.showModal();
    const video = videoRef.current;
    if (video) {
      // Called inside the tap/click handler, so mobile browsers (iOS included) allow
      // playback with sound.
      video.play().catch(() => {});
    } else {
      // Tapped before the player finished loading: mount it now and let it autoplay.
      setAutoPlay(true);
      setPlayerMounted(true);
    }
  };
  const closeVideo = () => dialogRef.current.close();

  return (
    <header className="hero">
      <div className="container hero__inner">
        <img
          className="hero__photo"
          src="/images/headshot.webp"
          alt="Jeffrey Almanzar, smiling"
          width="400"
          height="400"
          fetchPriority="high"
        />
        <h1 className="hero__name">Hi, I’m Jeffrey Almanzar.</h1>
        <p className="hero__summary">
          I’m a senior software engineer based in Miami, focused on software architecture, backend, and AI
          engineering.
        </p>
        <button type="button" className="meet-button" onClick={openVideo} aria-haspopup="dialog">
          <span className="meet-button__icon">
            <PlayIcon />
          </span>
          <span className="meet-button__label">Meet Jeffrey</span>
          <span className="meet-button__duration">1 min</span>
        </button>
        <SiteNav variant="home" />
      </div>

      <dialog
        ref={dialogRef}
        className="video-dialog"
        aria-label="Meet Jeffrey, a one-minute video"
        onClick={(e) => e.target === dialogRef.current && closeVideo()}
      >
        <div className="video-dialog__inner">
          <button type="button" className="video-dialog__close" onClick={closeVideo} aria-label="Close video">
            <CloseIcon />
          </button>
          {playerMounted && <IntroVideo mediaRef={videoRef} autoPlay={autoPlay} />}
        </div>
      </dialog>
    </header>
  );
}
