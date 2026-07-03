import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { GiEgyptianProfile } from "react-icons/gi";
import SubscriptionButton from "../components/SubscriptionButton";
import "./CreatorPage.css";
import { TbSeedling } from "react-icons/tb";
import VideoDashboardRow from "../userPage/VideoDashboardRow";
import Header from "../header/Header";

export default function CreatorPage() {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    const [subsCount, setSubsCount] = useState();
    const [videoCount, setVideoCount] = useState();
    const [videoInfos, setVideoInfos] = useState();
    const [seed, setSeed] = useState(1);

    const reset = () => {
        setSeed(Math.random());
    }

    const params = useParams();
    const creatorName = params.creatorName;

    useEffect(() => {
        const handleGetSubsCount = async() => {{
            try {
                const response = await fetch("http://localhost:8080/getSubsCount", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: creatorName
                });
                
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else {
                    const data = await response.json();
                    setSubsCount(data);
                }
                
            } catch (error) {
                console.log(error);
            }
        }}
        
        handleGetSubsCount();
        
    }, [seed]);

    useEffect(() => {
        const handleGetVideoCount = async() => {{
            try {
                const response = await fetch("http://localhost:8080/getCreatorVideoCount", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: creatorName
                });
                
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else {
                    const data = await response.json();
                    
                    setVideoCount(data);
                }
            } catch (error) {
                console.log(error);
            }
        }}
        handleGetVideoCount();
    }, [])

    useEffect(() => {
        const handleGetAllVideoInfo = async() => { {
        try {
            const response = await fetch("http://localhost:8080/getUserVideos", {
                method:"POST",
                headers: jsonHeaders,
                body: creatorName
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                const data = await response.json();
                setVideoInfos(data);
            }
        } catch (error) {
            console.log(error);
        }
        }}
        handleGetAllVideoInfo();
      }, []);

    
const navigateToVideo = ({id}) => {
    const navigate = useNavigate();
    navigate(`/videos/${id}`);
}

return (
    <div id='bodyContent'>
        <Header/>
        <div id='content'>
            <div className="creatorPageHeader">
                <div className="creatorProfileIcon"><GiEgyptianProfile /></div>
                <div className="creatorPageInfo">
        
                    <div className="creatorPageName">{creatorName}</div>
                    <div className="subsAndVideos">
                        <span className="creatorPageSubs">{subsCount} subscriber(s)</span>
                        <span className="creatorPageVideoCount">{videoCount} videos</span>
                    </div>
                    
                    <SubscriptionButton userName={creatorName} followerName={username} reset={reset}/>
                </div>
                
            </div>
            <div className="creatorVideos">
                    {videoInfos?.map((videoInfo) => {
                        return <VideoDashboardRow key={videoInfo.id} videoInfo={videoInfo}/>
                    })}
            </div>
        </div>
    </div>
)
}
