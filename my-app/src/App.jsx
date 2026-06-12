import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo } from './api'
import MainPageVideoCard from './MainPageVideoCard'
import Header from './Header'


function App() {
  const [videoInfos, setVideoInfos] = useState();

  useEffect(() => {
    handleGetAllVideoInfo();
  }, [])

  function handleGetAllVideoInfo() {
    console.log("getting data");
    
    getAllVideoInfo()
      .then(result => {
        console.log(result);
        setVideoInfos(result);
      })
  }


  return (
    <div id='content'>
      <Header />
      <div id="cardsSection">
        {videoInfos?.map((videoInfo) => {
          return <MainPageVideoCard key={videoInfo.id} videoInfo={videoInfo} />
      })}
      </div>
      
      
    </div>
  )
}



export default App
