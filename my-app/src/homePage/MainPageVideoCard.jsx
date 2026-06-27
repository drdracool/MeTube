import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect, useRef } from 'react';
import './MainPageVideoCard.css'

export default function MainPageVideoCard(videoInfo) {
    let navigate = useNavigate();
    const [thumbnailURL, setThumbnailURL] = useState();
    const [isMute, setIsMute] = useState(false);
    const [isPlaying, setIsPlaying] = useState(false);
    const videoRef = useRef();
    
    
    const uploadedTimeDisplay = calculateUploadedTime(videoInfo.videoInfo.uploadedTime);
    const sourceLink = "http://localhost:8080/getOneVideo/" + videoInfo.videoInfo.id.toString();
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + videoInfo.videoInfo.id.toString();
    
    return (
        <div className="mainPageVideoCard" onClick={() => navigate(`/videos/${videoInfo.videoInfo.id}`)}>
            <div className="mainPageVideoContainer">
                <div className="mainPageThumbnail">
                    <img src={imgLink} className="mainPageVideo"/>
                </div>
                <div className="mainPageVideoInfo">
                    <div className="mainPageVideoInfoTitle">{videoInfo.videoInfo.title}</div>
                    <div className="videoTextInfo">
                        <GiEgyptianProfile className='mainPageProfileLogo'/>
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