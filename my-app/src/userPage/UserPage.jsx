import { useState, useEffect } from "react"
import Header from "../header/Header"
import UploadModal from "./UploadModal"
import { useLocation, useNavigate } from "react-router";
import VideoDashboardRow from "./VideoDashboardRow";
import "./UserPage.css";
import EditModal from "./EditModal";

export default function UserPage() {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    const [seed, setSeed] = useState(1);
    let navigate = useNavigate();

    const reset = () => {
        setSeed(Math.random());
    }

    const {state} = useLocation();

    const [showUploadModal, setShowUploadModal] = useState(state ? state.showModalValue : false);
    const [editModalVideoInfo, setEditModalVideoInfo] = useState(state ? state.editModalVideoInfo : "");
    const [videoInfos, setVideoInfos] = useState();

    useEffect(() => {
        if (!sessionStorage.getItem("username")) {
            navigate("/signin");
        } else {
            console.log("fetching all user videos");
        
            const handleGetAllVideoInfo = async() => { {
            try {
                const response = await fetch("http://localhost:8080/getUserVideos", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: username
                });
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else {
                    if (!response.ok) {
                        throw new Error("Response status: " + response.status);
                    }
                    const data = await response.json();
                    setVideoInfos(data);
                }
            } catch (error) {
                console.log(error);
            }
            }}
            if (seed) handleGetAllVideoInfo();
            console.log(videoInfos);
        }
      }, [seed]);

    const removeVideo = (id) => {
        setVideoInfos(
            videoInfos.filter(video =>
                video.id !== id
            )
        );
    }

    return (
        <div id='bodyContent'>
            <Header setShowModal={setShowUploadModal}/>
            <div id='content'>
                <div id="userPageTable">
                    <h2 id="userPageTitle">Channel content</h2>
                    <div id="contentDashboard">
                        <div id="tableHeader">
                            <div id="videoHeader">Video</div>
                            <div>Date</div>
                            <div>Views</div>
                            <div>Comments</div>
                            <div></div>
                        </div>
                        <div id="userPageResultList" key={seed}>
                            {videoInfos?.map((videoInfo) => {
                                return <VideoDashboardRow key={videoInfo.id} videoInfo={videoInfo} setEditModalVideoInfo={setEditModalVideoInfo} removeVideo={removeVideo}/>
                            })}
                        </div>
                    </div>
                </div>
             </div>
                {showUploadModal && <UploadModal setShowModal={setShowUploadModal} reset={reset}/>}
                {editModalVideoInfo && <EditModal editModalVideoInfo={editModalVideoInfo} reset={reset} setEditModalVideoInfo={setEditModalVideoInfo}/>}
        </div>
    )
    
}
