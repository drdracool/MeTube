import { useEffect, useState } from 'react'
import './App.css'
import { getAllVideoInfo, search } from './api'
import SearchResultPage from './SearchResultPage'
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
      
      
    </div>
  )
}



export default App
