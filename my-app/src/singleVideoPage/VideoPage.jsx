import { useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import './VideoPage.css';
import Header from '../header/Header'
import VideoControls from "./VideoControls";
import VideoContainer from "./VideoContainer";
import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";

export default function VideoPage() {
    const { videoId } = useParams();

    const [videoInfo, setVideoInfo] = useState();

    useEffect(() => {
        const handleGetVideoInfo = async() => { {
        try {
            const response = await fetch("http://localhost:8080/getOneVideoInfo", {
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: videoId
            });
            if (!response.ok) {
                throw new Error("Response status: " + response.status);
            }
            const data = await response.json();
            setVideoInfo(data);
        } catch (error) {
            console.log(error);
        }
        }}
        handleGetVideoInfo();
    }, []);


    return (
        <div id='bodyContent'>
            <Header setShowModal={() => {return;}} />
            <div id="content">
                <VideoContainer videoId={videoId}/>
                {videoInfo && <div className="videoPageVideoInfo">
                    <div className="videoPageVideoTitle">{videoInfo.title}</div>
                    <div className="creatorInfo">
                        <GiEgyptianProfile className='mainPageProfileLogo'/>
                        <div className="creatorInfoText">
                            <div className="creatorName">{videoInfo.creatorName}</div>
                            <div className="viewsAndTime">
                                <span className="videoPageViews">{videoInfo.views} views</span>
                                <span className="videoPageTime">{calculateUploadedTime(videoInfo.uploadedTime)}</span>
                            </div>
                        </div>
                        
                    </div>
                </div>}
                
                
            </div>
        </div>
    )
}

