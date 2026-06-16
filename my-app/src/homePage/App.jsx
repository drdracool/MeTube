import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo } from '../api'
import MainPageVideoCard from './MainPageVideoCard'
import Header from '../header/Header'


function App() {
  const [videoInfos, setVideoInfos] = useState();

  useEffect(() => {
    handleGetAllVideoInfo();
  }, [])

  function handleGetAllVideoInfo() {
    console.log("getting data");
    
    getAllVideoInfo()
      .then(result => {
        setVideoInfos(result);
      })
  }


  return (
    <div id='bodyContent'>
      <Header />
      <div id='content'>
        <div id="cardsSection">
          {videoInfos?.map((videoInfo) => {
            return <MainPageVideoCard key={videoInfo.id} videoInfo={videoInfo} />
        })}
        </div>
      </div>
    </div>
  )
}



export default App
