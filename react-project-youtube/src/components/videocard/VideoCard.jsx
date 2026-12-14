

function VideoCard({ video }) {

  return (
    <div className="video-card">

      <div className="thumbnail">
        {video.thumbnail}
      </div>

      <h3>{video.title}</h3>

      <p>React Learning Channel</p>

      <p>10K views • 2 days ago</p>

    </div>
  );
}

export default VideoCard;
