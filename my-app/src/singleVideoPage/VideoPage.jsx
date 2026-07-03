import { useNavigate, useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import './VideoPage.css';
import Header from '../header/Header'
import VideoControls from "./VideoControls";
import VideoContainer from "./VideoContainer";
import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";
import SubscriptionButton from "../components/SubscriptionButton";
import { BsHandThumbsUp, BsFillHandThumbsUpFill } from "react-icons/bs";
import CommentSection from "./CommentSection";
import { redirectToLogin } from "../components/SubscriptionButton";

export default function VideoPage() {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    let navigate = useNavigate();
    const { videoId } = useParams();

    const [videoInfo, setVideoInfo] = useState();
    const [videoLikes, setVideoLikes] = useState();
    const [alreadyLiked, setAlreadyLiked] = useState(false);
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
                console.log(data);
                
                setVideoInfo(data);
            } catch (error) {
                console.log(error);
            }
        }}

        const handleGetVideoLikes = async() => { {
            try {
                const response = await fetch("http://localhost:8080/getLikes", {
                    method:"POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: videoId
                });
                if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                }
                const data = await response.text();
                console.log(data);
                
                setVideoLikes(data);
            } catch (error) {
                console.log(error);
            }
        }}

        const handleAlreadyLiked = async() => { {
            try {
                const response = await fetch("http://localhost:8080/alreadyLiked", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: JSON.stringify({"id": videoId, "username": sessionStorage.getItem("username")})
                });
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else  {
                    const data = await response.text();
                    setAlreadyLiked(String(data).toLowerCase() === 'true');
                }
                
            } catch (error) {
                console.log(error);
            }
        }}

        handleGetVideoInfo();
        handleGetVideoLikes();
        if (sessionStorage.getItem("username")) handleAlreadyLiked();
       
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

    const handleToggleVideoLikes = async() => { {
        try {
            const response = await fetch("http://localhost:8080/toggleLike", {
                method:"POST",
                headers: jsonHeaders,
                body: JSON.stringify({"id": videoId, "username": sessionStorage.getItem("username")})
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                const data = await response.text();
                setVideoLikes(data);
                setAlreadyLiked(!alreadyLiked);
            }
            
        } catch (error) {
            console.log(error);
        }
    }}

    return (
        <div id='bodyContent'>
            <Header setShowModal={() => {return;}} />
            <div id="content">
                <VideoContainer videoId={videoId}/>
                {videoInfo && <div className="videoPageVideoInfo">
                    <div className="videoPageVideoTitle">{videoInfo.title}</div>
                    <div className="creatorInfo">
                        <div className="creatorInfoLeft">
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
                        <div className="creatorInfoRight">
                            <button className="likeButton videoPageLikeButton videoButton" onClick={() => {
                                if (!sessionStorage.getItem("username")) {
                                    navigate("/signin");
                                } else {
                                    handleToggleVideoLikes();
                                }
                            } }>
                                {alreadyLiked ? <BsFillHandThumbsUpFill /> : <BsHandThumbsUp />} 
                                {videoLikes}
                            </button>
                        </div>
                        
                    </div>
                </div>}
                {videoInfo && <CommentSection videoId={videoId} creatorName={videoInfo.creatorName}/>}
            </div>
        </div>
    )
}

const SubscribeArea = ({status, videoInfo, creatorName}) => {
    const username = sessionStorage.getItem("username");
    if (status == 0) {
        return <EditButton videoInfo={videoInfo}/>
    } else if (status == 1) {
        return  <SubscriptionButton userName={creatorName} followerName={username} />
    } else if (status == 2) {
        return (
            <JoinButton />
        )
    }
}

const EditButton = ({videoInfo}) => {
    let navigate = useNavigate();
    const username = sessionStorage.getItem("username");
    return (
        <button className="editButton videoButton" onClick={() => {
            if (window.location.pathname != "/userPage") {
                navigate(`/userPage/${username}`, { state: { editModalVideoInfo: videoInfo } });
            }
        }}>Edit video</button>
    )
}

const JoinButton = () => {
    const navigate = useNavigate();
    return (
        <button className="joinButton videoButton" onClick={() => {navigate("/signin");}}>Join</button>
    )
}


