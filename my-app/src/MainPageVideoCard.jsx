import { calculateUploadedTime } from "./SearchResultVideoCard";
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import './MainPageVideoCard.css'

export default function MainPageVideoCard(videoInfo) {
    let navigate = useNavigate();
    
    const uploadedTimeDisplay = calculateUploadedTime(videoInfo.videoInfo.uploadedTime);

    return (
        <div className="mainPageVideoCard" onClick={() => navigate(`/videos/${videoInfo.videoInfo.id}`)}>
            <div className="mainPageVideoContainer">
                <div className="mainPageThumbnail"></div>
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