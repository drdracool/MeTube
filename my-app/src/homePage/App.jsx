import { useEffect, useState } from 'react'
import './App.css'
import MainPageVideoCard from './MainPageVideoCard'
import Header from '../header/Header'


function App() {
  const username = sessionStorage.getItem("username");
  const token = sessionStorage.getItem("token");
  const jsonHeaders = new Headers;
  jsonHeaders.append("Content-Type", "application/json");
  jsonHeaders.set("token", token);
  jsonHeaders.set("username", username);

  const [videoInfos, setVideoInfos] = useState();

  useEffect(() => {
    const handleGetAllVideoInfo = async() => { {
    try {
        const response = await fetch("http://localhost:8080/getAllVideoInfo", {
            method:"GET",
            headers: jsonHeaders,
        });
        if (!response.ok) {
            throw new Error("Response status: " + response.status);
        }
        const data = await response.json();
        setVideoInfos(data);
    } catch (error) {
        console.log(error);
    }
    }}
    handleGetAllVideoInfo();
  }, []);

  return (
    <div id='bodyContent'>
      <Header setShowModal={() => {return;}}/>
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
