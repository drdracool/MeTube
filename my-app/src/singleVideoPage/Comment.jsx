import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";
import { useEffect, useState } from "react";
import { BsHandThumbsUp, BsFillHandThumbsUpFill } from "react-icons/bs";

export default function Comment ({commentInfo}) {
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
        handleAlreadyLikedComment();
    }, [])

    const handleAlreadyLikedComment = async() => { {
        try {
            const response = await fetch("http://localhost:8080/alreadyLikedComment", {
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({"id": commentInfo.id, "username": sessionStorage.getItem("username")})
            });
            if (!response.ok) {
                throw new Error("Response status: " + response.status);
            }
            const data = await response.text();
            
            setAlreadyLiked(String(data).toLowerCase() === 'true');
        } catch (error) {
            console.log(error);
        }
    }}

    const handleToggleCommentLikes = async() => { {
        try {
            const response = await fetch("http://localhost:8080/toggleCommentLike", {
                method:"POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({"id": commentInfo.id, "username": sessionStorage.getItem("username")})
            });
            if (!response.ok) {
                throw new Error("Response status: " + response.status);
            }
            const data = await response.text();
            setLikes(data);
            
            handleAlreadyLikedComment();
        } catch (error) {
            console.log(error);
        }
    }}

    return (
        <div className="comment">
            <div className="commentProfile">
                <GiEgyptianProfile />
            </div>
            <div className="commentRight">
                <div className="commentorNameAndTime">
                    <span className="commentorName">@{commentInfo.username}</span>
                    <span className="commentTime">{calculateUploadedTime(commentInfo.commentTime)}</span>
                </div>
                <div className="commentContent">
                    {commentInfo.content}
                </div>
                <div className="commentLike" onClick={handleToggleCommentLikes}>
                    {alreadyLiked ? <BsFillHandThumbsUpFill /> : <BsHandThumbsUp />} 
                    {likes != 0 && likes}
                </div>
            </div>
            
        </div>
    )
}