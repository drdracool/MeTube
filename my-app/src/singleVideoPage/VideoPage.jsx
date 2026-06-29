import { useNavigate, useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import './VideoPage.css';
import Header from '../header/Header'
import VideoControls from "./VideoControls";
import VideoContainer from "./VideoContainer";
import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";
import SubscriptionButton from "../components/SubscriptionButton";

export default function VideoPage() {
    const { videoId } = useParams();

    const [videoInfo, setVideoInfo] = useState();
    const [subscribeAreaStatus, setSubscribeAreaStatus] = useState();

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
            return data;
        } catch (error) {
            console.log(error);
        }
        }}

       handleGetVideoInfo();
        
    }, []);

    useEffect(() => {
        const handleSubscribeAreaStatus = () => { {
            if (!videoInfo) return;
            if (sessionStorage.getItem("username")) {
                if (sessionStorage.getItem("username") == videoInfo.creatorName) {
                    setSubscribeAreaStatus(0);
                } else {
                    setSubscribeAreaStatus(1);
                }
            } else {
                setSubscribeAreaStatus(2);
            }
        }}
        handleSubscribeAreaStatus();
    },[videoInfo])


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
                            <div className="creatorName" onClick={(e) => {
                                e.stopPropagation();
                                navigate(`/creatorPage/${videoInfo.creatorName}`)
                            }}>{videoInfo.creatorName}</div>
                            <div className="viewsAndTime">
                                <span className="videoPageViews">{videoInfo.views} views</span>
                                <span className="videoPageTime">{calculateUploadedTime(videoInfo.uploadedTime)}</span>
                            </div>
                        </div>
                        <SubscribeArea status={subscribeAreaStatus} videoInfo={videoInfo} creatorName={videoInfo.creatorName}/>
                    </div>
                </div>}
            </div>
        </div>
    )
}

const SubscribeArea = ({status, videoInfo, creatorName}) => {
    const navigate = useNavigate();
    const username = sessionStorage.getItem("username");
    if (status == 0) {
        return <EditButton videoInfo={videoInfo}/>
    } else if (status == 1) {
        return  <SubscriptionButton userName={creatorName} followerName={username} />
    } else if (status == 2) {
        return (
            <div>
                <JoinButton />
                <SubscriptionButton userName={creatorName} followerName={username} />
            </div>
        )
    }
}

const EditButton = ({videoInfo}) => {
    let navigate = useNavigate();
    const username = sessionStorage.getItem("username");
    return (
        <button className="editButton subscribeButton" onClick={() => {
            if (window.location.pathname != "/userPage") {
                navigate(`/userPage/${username}`, { state: { editModalVideoInfo: videoInfo } });
            }
        }}>Edit video</button>
    )
}

const JoinButton = () => {
    return (
        <button className="joinButton subscribeButton">Join</button>
    )
}


