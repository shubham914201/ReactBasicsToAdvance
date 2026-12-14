import { useState } from 'react'
import Navbar from '../navbar/NavBar';
import Sidebar from '../sidebar/SideBar';
import VideoCard from '../videocard/VideoCard';
const Home = () => {

  const [search, setSearch] = useState("");

  const videos = [
    {
      id: 1,
      title: "HTML Full Course",
      thumbnail: "HTML Course"
    },
    {
      id: 2,
      title: "CSS Complete Tutorial",
      thumbnail: "CSS Course"
    },
    {
      id: 3,
      title: "JavaScript Full Course",
      thumbnail: "JavaScript Course"
    },
    {
      id: 4,
      title: "React Tutorial",
      thumbnail: "React Course"
    },
    {
      id: 5,
      title: "Java Full Course",
      thumbnail: "Java Course"
    },
    {
      id: 6,
      title: "Spring Boot Tutorial",
      thumbnail: "Spring Boot Course"
    }
  ];

  const filterVideos = videos.filter((video) =>
    video.title.toLowerCase().includes(search.toLowerCase())
  );
  return (
     <div className="app">

      <Navbar setSearch={setSearch} />

      <div className="main-container">

        <Sidebar />

        <div className="video-container">

          {filterVideos.length > 0 ? (

            filterVideos.map((video) => (
              <VideoCard
                key={video.id}
                video={video}
              />
            ))

          ) : (

            <h2>No videos found!</h2>

          )}

        </div>

      </div>

    </div>
  )
}

export default Home