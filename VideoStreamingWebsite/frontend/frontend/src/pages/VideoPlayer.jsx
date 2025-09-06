import { useLocation } from "react-router-dom";

export default function VideoPlayer() {
  const { state } = useLocation();
  const video = state?.video;

  if (!video) return <div className="container mt-5">No video found</div>;

  return (
    <div className="container mt-5">
      <h2>{video.title}</h2>
      <video width="100%" height="400" controls>
        <source src={video.url} type="video/mp4" />
      </video>
      <p className="mt-3">{video.description}</p>
    </div>
  );
}
