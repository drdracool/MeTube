import Header from "../header/Header"
import { useState, useRef, useEffect } from "react"
import "./EditModal.css"
import { RxCross1 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { AiOutlinePicture } from "react-icons/ai";

export default function EditModal({editModalVideoInfo, reset, setEditModalVideoInfo}) {
    
    const imgRef = useRef();
    const videoRef = useRef();
    const titleRef = useRef();
    const [title, setTitle] = useState(editModalVideoInfo.title);
    const [image, setImage] = useState();

    const sourceLink = "http://localhost:8080/getOneVideo/" + editModalVideoInfo.id.toString();
    const imgLink = "http://localhost:8080/getOneVideoThumbnail/" + editModalVideoInfo.id.toString();

    const submit = async(data) =>  {
        const response = await fetch("http://localhost:8080/updateVideo", {
            method: "POST",
            body: data,
        });
        
        if (response.status == 202) {
            reset();
        }
    }
        
    function handleForm(e) {
        e.preventDefault();
        
        const data = new FormData();
        data.append("id", editModalVideoInfo.id);
        
        if (title != editModalVideoInfo.title)  data.append("title", title);
        if (image) data.append("thumbnail", image);
        
        setEditModalVideoInfo("");
        
        if (data.get("title") || data.get("image")) {
            submit(data);  
        }
    }

    function handleImageChange(e) {
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
            imgRef.current.src = URL.createObjectURL(e.target.files[0]);
            imgRef.current.onload = function() {
                URL.revokeObjectURL(imgRef.current.src); 
            }
        } 
    }

    const keyUp = (e) => {
        setTitle(e.target.value)
    }

    return (
        <div id='uploadModal'>
            <div id="closeModalButtonContainer">
                <button id="closeModalButton" onClick={() => {
                    setEditModalVideoInfo("");
                }}><RxCross1 /></button>
            </div>
            <form id="uploadForm" onSubmit={handleForm}>
                <div className="uploadGroup">
                    <video 
                    controls
                    src={sourceLink} 
                    ref={videoRef}
                    id="editModalVideo"
                    // onDurationChange={onDurationChangeHandler}
                    // onEnded={onEnded}
                    // muted={isMute}
                    // autoPlay={true}
                ></video>
                </div>
                
                <div className="uploadGroup">
                    <div className="uploadTitle">Thumbnail</div>
                    <label className="customUpload">
                        <input type="file" name="image" onChange={handleImageChange} id="imageUploadInput" className="uploadInput"/>
                        <img src={imgLink} id="imgPreview" ref={imgRef}/>
                    </label>

                </div>
                
                <div className="uploadGroup">
                    <label htmlFor="titleUploadInput" className="uploadTitle">Title
                    </label>
                    <input
                    type="text"
                    name="title"
                    id="titleUploadInput"
                    placeholder="Add a title that describes your video"
                    defaultValue={editModalVideoInfo.title}
                    maxLength={100}
                    required
                    ref={titleRef}
                    onChange={keyUp}
                    />
                </div>
                
                <div id="modalSubmitButtonContainer">
                    <button type="submit" 
                        id="modalSubmitButton">
                    Update
                    </button>
                </div>
                
            </form>
        </div>
    )
}