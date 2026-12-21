import { NeutralVideoSkin, VideoPlayer } from '@videojs/react/video';
import { YouTubeVideo } from '@videojs/react/media/youtube-video';
import '@videojs/react/video/neutral-skin.css';

// Intro video hosted on YouTube, played through Video.js's Neutral skin.
// With autoplay off and preload="none", nothing loads from YouTube until play is
// pressed. With autoplay on (opened from the "Meet Jeffrey" button), it starts at once.
const INTRO_VIDEO = 'https://www.youtube-nocookie.com/embed/Kec2qLNAgIw';

export default function IntroVideo({ autoplay = false }) {
  return (
    <VideoPlayer poster="/images/intro-video-poster.webp">
      <NeutralVideoSkin className="intro-video">
        <YouTubeVideo
          source={{ src: INTRO_VIDEO, engine: { youtube: { rel: 0 } } }}
          preload="none"
          autoplay={autoplay}
          playsInline
        />
      </NeutralVideoSkin>
    </VideoPlayer>
  );
}
