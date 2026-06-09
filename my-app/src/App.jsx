import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo } from './api'
import VideoCard from './VideoCard'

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
      <h1>Welcome to MeTube!</h1>
      {videoInfos?.map((videoInfo) => {
        console.log("videoInfo.title" + videoInfo.title)
        return <VideoCard key={videoInfo.id} videoInfo={videoInfo} />
      })}
    </div>
  )
}

export default App
