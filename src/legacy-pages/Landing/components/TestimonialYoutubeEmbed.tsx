import React from 'react';
import {
  fallbackYoutubeThumbnail,
  youtubeThumbnailSrcSet,
  youtubeThumbnailUrl,
} from 'utils/youtubeThumbnail';

type Props = {
  youtubeId: string;
  title: string;
  playing: boolean;
  onPlay: (button: HTMLButtonElement) => void;
};

export function TestimonialYoutubeEmbed({ youtubeId, title, playing, onPlay }: Props) {
  const thumbSrc = youtubeThumbnailUrl(youtubeId);

  return (
    <div className="testimonial-video-frame">
      {playing ? (
        <iframe
          className="testimonial-video-iframe"
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?rel=0&autoplay=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          className="testimonial-video-launch"
          onClick={(event) => onPlay(event.currentTarget)}
          aria-label={`${title} — videoni ijro etish`}
        >
          <img
            src={thumbSrc}
            srcSet={youtubeThumbnailSrcSet(youtubeId)}
            sizes="(max-width: 768px) 85vw, 320px"
            alt=""
            className="testimonial-video-thumb"
            decoding="async"
            loading="lazy"
            onError={(event) => fallbackYoutubeThumbnail(event.currentTarget, youtubeId)}
          />
          <span className="testimonial-video-play-badge" aria-hidden />
        </button>
      )}
    </div>
  );
}
