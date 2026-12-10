import React, { useState } from "react";
import { Play } from "lucide-react";
import { asset } from "./ui";

// Click-to-load YouTube player. Until someone presses play the page shows our own poster image,
// so a visitor who only browses never contacts YouTube; the player then loads from
// youtube-nocookie.com (privacy-enhanced mode). Videos without an id are skipped.
const VideoPlayer = ({ videos, title }) => {
  const list = videos.filter((v) => v.id);
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState(false);
  if (!list.length) return null;
  const v = list[Math.min(current, list.length - 1)];

  return (
    <div className="at-video">
      {list.length > 1 && (
        <div className="at-video-tabs" role="tablist" aria-label={`${title} videos`}>
          {list.map((x, i) => (
            <button
              key={x.id}
              type="button"
              role="tab"
              aria-selected={i === current}
              className={i === current ? "is-on" : ""}
              onClick={() => {
                setCurrent(i);
                setPlaying(false);
              }}
            >
              {x.label} · {x.length}
            </button>
          ))}
        </div>
      )}
      <div className="at-video-frame">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&modestbranding=1`}
            title={`${title}: ${v.label}`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        ) : (
          <button type="button" className="at-video-poster" onClick={() => setPlaying(true)} aria-label={`Play ${title}: ${v.label} (${v.length})`}>
            <img src={asset(v.poster)} alt="" loading="lazy" />
            <span className="at-video-play">
              <Play size={18} fill="currentColor" /> Watch · {v.length}
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

export default VideoPlayer;
