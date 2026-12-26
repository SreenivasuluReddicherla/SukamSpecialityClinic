import React, { useState } from "react";
import { FiPlay, FiPlayCircle } from "react-icons/fi";

export default function DoctorVideos({ videos }) {
  const [selected, setSelected] = useState(videos[0]);

  return (
    <section className="profile-videos">
      <h2>Videos from the doctor</h2>
      <div className="profile-playlist">
        <div>
          <iframe key={selected.url} loading="lazy" src={selected.url} title={selected.title}
            allow="encrypted-media; picture-in-picture" allowFullScreen />
          <a href={selected.url.replace("/embed/", "/watch?v=")} target="_blank" rel="noopener noreferrer">
            <FiPlayCircle /> Watch on YouTube
          </a>
        </div>
        <div className="profile-video-list" role="group" aria-label="Choose a video">
          {videos.map(video => (
            <button key={video.url} aria-pressed={selected === video} onClick={() => setSelected(video)}>
              <FiPlay aria-hidden="true" />{video.title}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
