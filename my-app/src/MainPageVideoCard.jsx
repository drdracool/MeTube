import { calculateUploadedTime } from "./SearchResultVideoCard";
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

    useEffect(() => {
        // const fetchThumbnail = async() => {
        //     try {
        //         const response = await fetch(`http://localhost:8080/getOneVideoThumbnail/${videoInfo.videoInfo.id}`);
        //         const data = await response.blob();
        //         const objectURL = URL.createObjectURL(data);
        //         setThumbnailURL(objectURL);
        //     } catch (error) {
        //         console.log(error)
        //     }
        // }
        // fetchThumbnail();
        fetch(`http://localhost:8080/getOneVideoThumbnail/${videoInfo.videoInfo.id}`)
            .then(response => response.json()) 
            .then(result => {
                console.log(result);
                const imgURL = "data:image/png;base64," + result;
                setThumbnailURL(imgURL);
            })
            .catch(error => console.error("Error fetching image:", error));
    }, []);

    return (
        <div className="mainPageVideoCard" onClick={() => navigate(`/videos/${videoInfo.videoInfo.id}`)}>
            <div className="mainPageVideoContainer">
                <div className="mainPageThumbnail">
                    <img src={thumbnailURL} className="mainPageVideo"/>
                    {/* <video 
                    className="mainPageVideo"
                    src={sourceLink} 
                    muted={isMute}
                    ref={videoRef}
                    onLoadedMetadata={() => {
                        videoRef.current.currentTime = videoRef.current.duration.toFixed(2);
                    }}
                    // autoPlay={true}
                ></video> */}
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