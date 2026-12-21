import { useRef } from 'react';
import { NeutralVideoSkin, VideoPlayer } from '@videojs/react/video';
import { YouTubeVideo } from '@videojs/react/media/youtube-video';
import '@videojs/react/video/neutral-skin.css';

// Intro video hosted on YouTube, played through Video.js's Neutral skin.
// With autoplay off and preload="none", nothing loads from YouTube until play is
// pressed. With autoplay on (opened from the "Meet Jeffrey" button), it starts at once.
const INTRO_VIDEO = 'https://www.youtube-nocookie.com/embed/Kec2qLNAgIw';

// YouTube may switch captions on by itself (e.g. from the viewer's saved preference),
// and the Video.js adapter mirrors that state when playback starts. Turn them off
// once, right at the start; viewers can still enable them with the captions button.
// Switching a track off through the adapter counts as a caption choice, so YouTube
// doesn't re-apply its default afterwards.
const CAPTIONS_DEFAULT_WINDOW_MS = 5000;

export default function IntroVideo({ autoplay = false }) {
  const mediaRef = useRef(null);
  const captionsHandled = useRef(false);

  const startCaptionsOff = () => {
    const adapter = mediaRef.current;
    if (!adapter || captionsHandled.current) return;
    captionsHandled.current = true;

    const tracks = adapter.textTracks;
    const startedAt = Date.now();
    const turnOff = () => {
      // After the first few seconds, any caption change is the viewer's choice: leave it.
      if (Date.now() - startedAt > CAPTIONS_DEFAULT_WINDOW_MS) {
        tracks.removeEventListener('change', turnOff);
        return;
      }
      let turnedOff = false;
      for (const track of tracks) {
        if (track.mode === 'showing') {
          track.mode = 'disabled';
          turnedOff = true;
        }
      }
      if (turnedOff) tracks.removeEventListener('change', turnOff);
    };
    tracks.addEventListener('change', turnOff);
  };

  return (
    <VideoPlayer poster="/images/intro-video-poster.webp">
      <NeutralVideoSkin className="intro-video">
        <YouTubeVideo
          mediaRef={mediaRef}
          onPlay={startCaptionsOff}
          source={{ src: INTRO_VIDEO, engine: { youtube: { rel: 0 } } }}
          preload="none"
          autoplay={autoplay}
          playsInline
        />
      </NeutralVideoSkin>
    </VideoPlayer>
  );
}
