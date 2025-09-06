import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const sampleVideos = [
  {
    _id: "1",
    title: "Big Buck Bunny",
    description: "Funny short film",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnail: "https://peach.blender.org/wp-content/uploads/title_anouncement.jpg",
  },
  {
    _id: "2",
    title: "Sintel",
    description: "Animated short film",
    url: "https://media.w3.org/2010/05/sintel/trailer_hd.mp4",
    thumbnail: "https://mango.blender.org/wp-content/uploads/2012/05/sintelposter.jpg",
  },
  {
    _id: "3",
    title: "Tears of Steel",
    description: "Sci-fi short film",
    url: "https://media.w3.org/2010/05/video/movie_300.mp4",
    thumbnail: "https://mango.blender.org/wp-content/uploads/2013/05/Tears-of-Steel-Poster1.jpg",
  },
  {
    _id: "4",
    title: "Nature Video",
    description: "Beautiful nature scenes",
    url: "https://www.w3schools.com/html/movie.mp4",
    thumbnail: "https://wallpapercave.com/wp/wp5162888.jpg",
  },
  {
    _id: "5",
    title: "For Bigger Blazes",
    description: "Google test video",
    url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    thumbnail: "https://i.ytimg.com/vi/tQ29kKpHME4/maxresdefault.jpg",
  },
  // ➡️ Continue up to 20
];

export default function Home() {
  const [videos, setVideos] = useState([]);

  useEffect(() => {
    setVideos(sampleVideos);
  }, []);

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Available Videos</h2>
      <div className="row">
        {videos.map((v) => (
          <div key={v._id} className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm">
              <img
                src={v.thumbnail}
                className="card-img-top"
                alt={v.title}
                style={{ height: "180px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{v.title}</h5>
                <p className="card-text">{v.description}</p>
                <Link to={`/video/${v._id}`} state={{ video: v }} className="btn btn-dark w-100">
                  Watch Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
