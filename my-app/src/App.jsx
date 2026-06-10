import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo } from './api'
import VideoCard from './VideoCard'
import Header from './Header'


function App() {
  const [videoInfos, setVideoInfos] = useState();

  useEffect(() => {
    handleGetAllVideoInfo();
  }, [])

  function handleGetAllVideoInfo() {
    getAllVideoInfo()
      .then(result => {
        console.log(result);
        setVideoInfos(result);
      })
  }

  return (
    <div id='content'>
      <Header />
      
      {videoInfos?.map((videoInfo) => {
        return <VideoCard key={videoInfo.id} videoInfo={videoInfo} />
      })}
    </div>
  )
}

export default App
