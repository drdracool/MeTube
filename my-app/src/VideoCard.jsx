import './VideoCard.css';
import { GiEgyptianProfile } from "react-icons/gi";

export default function VideoCard(videoInfo){
    
    const uploadedTimeDisplay = calculateUploadedTime(videoInfo.videoInfo.uploadedTime);

    function calculateUploadedTime(uploadedTime) {
        console.log("uploadedTime: " + uploadedTime)
        const delta = (Date.now() - Date.parse(uploadedTime)) / 1000;
        console.log("title: " + videoInfo.videoInfo.title + " time difference: " + delta);
        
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

    return (
        <div className="videoCard">
            <div className="thumbnail">

            </div>
            <div className="videoInfo">
                <div className="videoInfoTitle">{videoInfo.videoInfo.title}</div>
                <div className='videoInfoViewsAndTime'>
                    <span className="videoInfoViews">{videoInfo.videoInfo.views} Views</span>
                    <span className="videoInfoUploadedTime">{uploadedTimeDisplay}</span>
                </div>
                <div className='videoInfoCreator'>
                    <GiEgyptianProfile className='profileLogo'/>
                    <span className="videoInfoCreatorId">{videoInfo.videoInfo.creatorName}</span>
                </div>
                
                
            </div>
        </div>
    )
}