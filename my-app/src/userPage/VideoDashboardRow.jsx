import { useEffect, useState } from "react";
import "./VideoDashboardRow.css"
import { useNavigate } from "react-router";

export default function VideoDashboardRow({videoInfo, setEditModalVideoInfo=null, removeVideo}) {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    const navigate = useNavigate();
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + videoInfo.id.toString();
    const [commentCount, setCommentCount] = useState();

    useEffect(() => {
        const handleCountVideoComments = async() => { {
            try {
                const response = await fetch("http://localhost:8080/countVideoComments", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: videoInfo.id
                });
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else {
                    const data = await response.text();
                    console.log(data);
                    
                    setCommentCount(data);
                }
            } catch (error) {
                console.log(error);
            }
        }}
        handleCountVideoComments();
    }, [])

    const handleRemoveVideo = async(e) => { {
        e.stopPropagation();
        try {
            const response = await fetch("http://localhost:8080/removeVideo", {
                method:"POST",
                headers: jsonHeaders,
                body: videoInfo.id
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                removeVideo(videoInfo.id);
            }
            
        } catch (error) {
            console.log(error);
        }
    }}

    return (
        <div className="tableRow" onClick={() => {
            if (setEditModalVideoInfo) {
                setEditModalVideoInfo(videoInfo);
            } else {
                navigate(`/videos/${videoInfo.id}`)
            }
        }}>
            <div className="videoCell">
                <div className="tableThumbnailContainer">
                    <img src={`${imgLink}?${new Date().getTime()}`} className="tableThumbnail"/>
                </div>
                <div className="tableTitle">
                    {limitTitleLength(videoInfo.title)}
                </div>
            </div>
            <div className="tableUploadedTime">
                {formatDate(videoInfo.uploadedTime)}
            </div>
            <div className="tableViews">
                {videoInfo.views}
            </div>
            <div className="tableComments">
                {commentCount}
            </div>
            <div className="tableButton">
                <button className="deleteVideoButton videoButton" onClick={handleRemoveVideo}>Delete</button>
            </div>
        </div>
    )
}

function limitTitleLength (title) {
    if (title.length > 50) {
        return title.substring(0, 31) + "...";
    } else {
        return title;
    }
}

function formatDate(date) {
    const uploadedDate = new Date(Date.parse(date));
    const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return uploadedDate.getDate() + " " + monthNames[uploadedDate.getMonth()] + " " + uploadedDate.getFullYear();
}