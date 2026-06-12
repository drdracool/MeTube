import { calculateUploadedTime } from "./SearchResultVideoCard";
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import './MainPageVideoCard.css'

export default function MainPageVideoCard(videoInfo) {
    let navigate = useNavigate();
    const [isMute, setIsMute] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef();
    
    
    const uploadedTimeDisplay = calculateUploadedTime(videoInfo.videoInfo.uploadedTime);
    const sourceLink = "http://localhost:8080/getOneVideo/" + videoInfo.videoInfo.id.toString();

    useEffect(() => {
        if (isPlaying) {
            videoRef.current.play();
            setVideoProgress(videoRef.current.currentTime);
            startTimer();

        } else {
            videoRef.current.pause();
            
        }
    }, [isPlaying]);

    return (
        <div className="mainPageVideoCard" onClick={() => navigate(`/videos/${videoInfo.videoInfo.id}`)}>
            <div className="mainPageVideoContainer">
                <div className="mainPageThumbnail">
                    <video 
                    className="mainPageVideo"
                    src={sourceLink} 
                    muted={isMute}
                    ref={videoRef}
                    onLoadedMetadata={() => {
                        videoRef.current.currentTime = videoRef.current.duration.toFixed(2);
                    }}
                    // autoPlay={true}
                ></video>
                </div>
                <div className="mainPageVideoInfo">
                    <GiEgyptianProfile className='mainPageProfileLogo'/>
                    <div className="videoTextInfo">
                        <div className="mainPageVideoInfoTitle">{videoInfo.videoInfo.title}</div>
                        <span className="mainPageVideoInfoCreatorId">{videoInfo.videoInfo.creatorName}</span>
                        <div className='mainPageVideoInfoViewsAndTime'>
                            <span className="mainPageVideoInfoViews">{videoInfo.videoInfo.views} Views</span>
                            <span className="mainPageVideoInfoUploadedTime">{uploadedTimeDisplay}</span>
                        </div>
                    </div>
                </div>
            </div>
            
        </div>
    )
}