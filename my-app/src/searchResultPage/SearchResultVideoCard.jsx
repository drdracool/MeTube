import './SearchResultPage.css';
import './SearchResultPage.css';
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';

export default function SearchResultVideoCard({videoInfo}) {
    let navigate = useNavigate();
    
    const uploadedTimeDisplay = calculateUploadedTime(videoInfo.uploadedTime);
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + videoInfo.id.toString();


    return (
        <div className="videoCard" onClick={() => navigate(`/videos/${videoInfo.id}`)}>
            <div className="thumbnail">
                <img src={imgLink} className="sarchPageVideo"/>
            </div>
            <div className="videoInfo">
                <div className="videoInfoTitle">{videoInfo.title}</div>
                <div className='videoInfoViewsAndTime'>
                    <span className="videoInfoViews">{videoInfo.views} Views</span>
                    <span className="videoInfoUploadedTime">{uploadedTimeDisplay}</span>
                </div>
                <div className='videoInfoCreator'>
                    <GiEgyptianProfile className='profileLogo'/>
                    <span className="videoInfoCreatorId creatorName" onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/creatorPage/${videoInfo.creatorName}`)
                    }}>{videoInfo.creatorName}</span>
                </div>
                
                
            </div>
        </div>
    )
}

export function calculateUploadedTime(uploadedTime) {
        const delta = (Date.now() - Date.parse(uploadedTime)) / 1000;
        
        if (delta < 60 * 60) {
            return calculateUploadedTimeDisplay(Math.floor(delta / 60), "minute");
        } else if (delta >= 60*60 && delta < 60*60*24) {
            return calculateUploadedTimeDisplay(Math.floor(delta / (60 * 60)), "hour");
        } else if (delta >= 60*60*24 && delta < 60*60*24*30) {
            return calculateUploadedTimeDisplay(Math.floor(delta / (60 * 60 * 24)), "day");
        } else if (delta >= 60*60*24*30 && delta <= 60*60*24*365) {
            return calculateUploadedTimeDisplay(Math.floor(delta / (60 * 60 * 24 * 30)), "month");
        } else {
            return calculateUploadedTimeDisplay(Math.floor(delta / (60 * 60 * 24 * 365)), "year");
        }
    }

function calculateUploadedTimeDisplay(delta, unit) {
    if (delta == 1) {
        return `1 ${unit} ago`;
    } else {
        return `${delta} ${unit}s ago`;
    }
}