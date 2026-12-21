import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import SiteNav from './SiteNav';

// Video.js loads only when the visitor opens the video, keeping the homepage light.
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
  const [videoOpen, setVideoOpen] = useState(false);

  // Unmount the player whenever the dialog closes (Escape, ✕ or backdrop), which stops playback.
  useEffect(() => {
    const dialog = dialogRef.current;
    const onClose = () => setVideoOpen(false);
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const openVideo = () => {
    setVideoOpen(true);
    dialogRef.current.showModal();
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
          {videoOpen && <IntroVideo autoplay />}
        </div>
      </dialog>
    </header>
  );
}
