import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo } from './api'
import VideoCard from './VideoCard'
import { PiYoutubeLogoBold } from "react-icons/pi";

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
      <div id='headerSection'>
        <PiYoutubeLogoBold/>
        <h1>MeTube</h1>
      </div>
      
      {videoInfos?.map((videoInfo) => {
        console.log("videoInfo.title" + videoInfo.title)
        return <VideoCard key={videoInfo.id} videoInfo={videoInfo} />
      })}
    </div>
  )
}

export default App
