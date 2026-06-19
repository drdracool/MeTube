import { useState, useEffect } from "react"
import Header from "../header/Header"
import UploadModal from "./UploadModal"
import { useLocation } from "react-router";
import VideoDashboardRow from "./VideoDashboardRow";
import "./UserPage.css";

export default function UserPage() {
    const {state} = useLocation();
    const [showModal, setShowModal] = useState(state.showModalValue);
    const [videoInfos, setVideoInfos] = useState();
    const [seed, setSeed] = useState(1);

    const reset = () => {
        setSeed(Math.random());
    }

    useEffect(() => {
        console.log("fetching all user videos");
        
        const handleGetAllVideoInfo = async() => { {
        try {
            const response = await fetch("http://localhost:8080/getUserVideos", {
                method:"POST",
                headers: {
                    "Content-Type": "text/plain",
                },
                body: sessionStorage.getItem("username")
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
        if (seed) handleGetAllVideoInfo();
        console.log(videoInfos);
        
      }, [seed]);

    return (
        <div id='bodyContent'>
            <Header setShowModal={setShowModal}/>
            <div id="userPageTable">
                <h1 id="userPageTitle">Channel content</h1>
                <div id="contentDashboard">
                    <div id="tableHeader">
                        <div>Video</div>
                        <div>Date</div>
                        <div>Views</div>
                    </div>
                    <div id="userPageResultList" key={seed}>
                        {videoInfos?.map((videoInfo) => {
                            return <VideoDashboardRow key={videoInfo.id} videoInfo={videoInfo} />
                        })}
                    </div>
                </div>
                
            </div>
                
            
                {showModal && <UploadModal setShowModal={setShowModal} reset={reset}/>}
        </div>
    )
    
}
