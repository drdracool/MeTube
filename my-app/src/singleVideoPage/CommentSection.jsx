import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import "./CommentSection.css";
import { GiEgyptianProfile } from "react-icons/gi";
import Comment from "./Comment";
import { redirectToLogin } from "../components/SubscriptionButton";

export default function CommentSection({videoId, creatorName}) {
    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    const [comments, setComments] = useState();
    const [content, setContent] = useState();
    const [expandCommentInput, setExpandCommentInput] = useState(false);

    const inputRef = useRef();

    useEffect(() => {
        const handleGetAllComments = async() => { {
        try {
            const response = await fetch("http://localhost:8080/getVideoComments", {
                method:"POST",
                headers:  {
                    "Content-Type": "application/json",
                },
                body: videoId
            });
            if (!response.ok) {
                throw new Error("Response status: " + response.status);
            }
            const data = await response.json();
            setComments(data);
        } catch (error) {
            console.log(error);
        }
        }}
        handleGetAllComments();
      }, []);

    const submitComment = async(e) => {
        e.preventDefault();
        const data = new FormData();
        data.append("content", content);
        data.append("videoId", videoId);
        data.append("username", username);
        data.append("token", token)
        
        const request = new Request("http://localhost:8080/addComment", {
            method: "POST",
            body: data,
        });

        const response = await fetch(request);
        const newComments = await response.json();
        setComments(newComments);
        inputRef.current.value = "";
        setContent("");
        setExpandCommentInput(false);
    }

    const removeComment = (id) => {
        setComments(
            comments.filter(comment =>
                comment.id !== id
            )
        );
    }

    var navigate = useNavigate();
    
    return (
        <div className="commentSection">
            <div className="commentHeader">
                {comments?.length} Comments
            </div>
            <div className="addCommentSection">
                <GiEgyptianProfile className={"commentorProfile " + (expandCommentInput && "enlarge")}/>
                <form 
                className="commentEditForm" 
                id="commentEditForm" 
                onSubmit={submitComment}
                >
                    <input 
                    className="commentInput"
                    onClick={() => {
                        if (!username) {navigate("/signin");}
                    }}
                    type="text" 
                    name="content" 
                    onChange={(e) => setContent(e.target.value)}
                    minLength={0}
                    maxLength={400}
                    placeholder="Add a comment..."
                    ref={inputRef}
                    onFocus={() => setExpandCommentInput(true)}
                    onKeyDown={(e) => {
                        if (e.key == "Enter") {submitComment(e);};
                    }}/>
                    {expandCommentInput && <div className="commentButtons">
                        <button className="cancelCommentButton" onClick={() => {
                            setExpandCommentInput(false);
                            setContent("");
                        }}>Cancel</button>
                        <button form="commentEditForm" className="submitCommentButton" type="submit" disabled={!content}>Comment</button>
                    </div>}
                    
                </form>
            </div>
            <div className="allComments">
                {comments?.map((comment) => {
                    return <Comment key={comment.id} commentInfo={comment} removeComment={removeComment} creatorName={creatorName}/>
                })}
            </div>
            
        </div>
    )
}

