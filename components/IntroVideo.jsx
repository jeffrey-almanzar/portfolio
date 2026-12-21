import { NeutralVideoSkin, Video, VideoPlayer } from '@videojs/react/video';
import '@videojs/react/video/neutral-skin.css';

// "Meet Jeffrey" intro video: a self-hosted MP4 (1080p H.264, ~18 MB, faststart)
// played through Video.js's Neutral skin. preload="none" means no video data is
// downloaded until playback starts; the browser then streams it as it plays.
export default function IntroVideo({ mediaRef, autoPlay = false }) {
  return (
    <VideoPlayer poster="/images/intro-video-poster.webp">
      <NeutralVideoSkin className="intro-video">
        <Video mediaRef={mediaRef} src="/videos/meet-jeffrey.mp4" preload="none" playsInline autoPlay={autoPlay} />
      </NeutralVideoSkin>
    </VideoPlayer>
  );
}
