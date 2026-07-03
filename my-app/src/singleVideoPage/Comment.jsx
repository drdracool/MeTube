import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { BsHandThumbsUp, BsFillHandThumbsUpFill } from "react-icons/bs";

export default function Comment ({commentInfo, removeComment, creatorName}) {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    var navigate = useNavigate();

    const [likes, setLikes] = useState();
    const [alreadyLiked, setAlreadyLiked] = useState();

    useEffect(() => {
        const handleGetVideoLikes = async() => { {
            try {
                const response = await fetch("http://localhost:8080/getCommentLikes", {
                    method:"POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: commentInfo.id
                });
                if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                }
                const data = await response.text();
                console.log(data);
                
                setLikes(data);
            } catch (error) {
                console.log(error);
            }
        }}

        handleGetVideoLikes();
        if (username) {
            handleAlreadyLikedComment();
        }
    }, [username])

    const handleAlreadyLikedComment = async() => { {
        try {
            const response = await fetch("http://localhost:8080/alreadyLikedComment", {
                method:"POST",
                headers: jsonHeaders,
                body: JSON.stringify({"id": commentInfo.id, "username": username})
            });
            if (response.status == 401) {
                return;
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                const data = await response.text();
            
                setAlreadyLiked(String(data).toLowerCase() === 'true');
            }
            
        } catch (error) {
            console.log(error);
        }
    }}

    const handleToggleCommentLikes = async() => { {
        try {
            const response = await fetch("http://localhost:8080/toggleCommentLike", {
                method:"POST",
                headers: jsonHeaders,
                body: JSON.stringify({"id": commentInfo.id, "username": sessionStorage.getItem("username")})
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                const data = await response.text();
                setLikes(data);
            }
            
            
            handleAlreadyLikedComment();
        } catch (error) {
            console.log(error);
        }
    }}

    const handleDeleteComment = async() => { {
        try {
            const response = await fetch("http://localhost:8080/removeComment", {
                method:"POST",
                headers: jsonHeaders,
                body: commentInfo.id
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } else {
                removeComment(commentInfo.id)
            }
            
        } catch (error) {
            console.log(error);
        }
    }}

    return (
        <div className="comment">
            <div className="commentProfile">
                <GiEgyptianProfile />
            </div>
            <div className="commentMiddle">
                <div className="commentorNameAndTime">
                    <span className="commentorName">@{commentInfo.username}</span>
                    <span className="commentTime">{calculateUploadedTime(commentInfo.commentTime)}</span>
                </div>
                <div className="commentContent">
                    {commentInfo.content}
                </div>
                <div className="commentLike" onClick={() => {
                    if (!username) {
                        navigate("/signin");
                    } else {
                        handleToggleCommentLikes();
                    }
                } }>
                    {alreadyLiked ? <BsFillHandThumbsUpFill /> : <BsHandThumbsUp />} 
                    {likes != 0 && likes}
                </div>
            </div>
            {(username && (commentInfo.username == username || username == creatorName)) && <div className="commentRight">
                <button className="deleteCommentButton textButton" onClick={handleDeleteComment}>
                    Delete
                </button>
            </div>}
            
        </div>
    )
}
