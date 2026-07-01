import { useState, useEffect, useRef } from "react";
import "./CommentSection.css";
import { GiEgyptianProfile } from "react-icons/gi";
import { calculateUploadedTime } from "../searchResultPage/SearchResultVideoCard";

export default function CommentSection({videoId}) {
    const username = sessionStorage.getItem("username");
    const [comments, setComments] = useState();
    const [content, setContent] = useState();
    const [expandCommentInput, setExpandCommentInput] = useState(false);

    const inputRef = useRef();

    useEffect(() => {
        const handleGetAllComments = async() => { {
        try {
            const response = await fetch("http://localhost:8080/getVideoComments", {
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
        
        const request = new Request("http://localhost:8080/addComment", {
            method: "POST",
            body: data,
        });

        const response = await fetch(request);
        const newComments = await response.json();
        setComments(newComments);
        inputRef.current.value = "";
        setContent("");
    }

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
                    type="text" 
                    name="content" 
                    onChange={(e) => setContent(e.target.value)}
                    minLength={0}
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
                        <button form="commentEditForm" className="submitCommentButton" type="submit">Comment</button>
                    </div>}
                    
                </form>
            </div>
            {comments?.map((comment) => {
                return <Comment key={comment.id} commentInfo={comment} />
            })}
        </div>
    )
}

const Comment = ({commentInfo}) => {
    return (
        <div className="comment">
            <div className="commentProfile">
                <GiEgyptianProfile />
            </div>
            <div className="commentorNameAndTime">
                <div className="commentorName">@ {commentInfo.username}</div>
                <div className="commentTime">{calculateUploadedTime(commentInfo.commentTime)}</div>
            </div>
            <div className="commentContent">
                {commentInfo.content}
            </div>
        </div>
    )
}