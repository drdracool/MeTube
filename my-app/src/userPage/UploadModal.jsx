import Header from "../header/Header"
import { useState, useRef } from "react"
import "./UploadModal.css"
import { RxCross1 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { AiOutlinePicture } from "react-icons/ai";

export default function UploadModal({setShowModal}) {
    const [title, setTitle] = useState("");
    const [video, setVideo] = useState("");
    const [image, setImage] = useState("");

    const imgRef = useRef();
    const videoRef = useRef();

    function handleForm(e) {
        e.preventDefault();

        const username = sessionStorage.getItem("username");

        const data = new FormData();
        data.append("video", video);
        data.append("title", title);
        data.append("creatorName", username);
        data.append("thumbnail", image)

        console.log("uploading");
        
        fetch("http://localhost:8080/upload", {
            method: "POST",
            body: data,
        });
    }

    function handleVideoChange(event) {
        
        
        if (event.target.files && event.target.files[0]) {
            setVideo(event.target.files[0]);
            var reader = new FileReader();
            reader.onload = function(e) {
                videoRef.current.src = e.target.result;
                videoRef.current.load();
            }.bind(this);

            reader.readAsDataURL(event.target.files[0]);
        } 
    }

    function handleImageChange(e) {
        console.log("upload image");
        
        console.log(event.target.files[0]);
        if (e.target.files && e.target.files[0]) {
            setImage(e.target.files[0]);
            imgRef.current.src = URL.createObjectURL(e.target.files[0]);
            imgRef.current.onload = function() {
                URL.revokeObjectURL(imgRef.current.src); 
            }
        } 
    }

    return (
        <div id='uploadModal'>
            <div id="closeModalButtonContainer">
                <button id="closeModalButton" onClick={() => {
                    setShowModal(false);
                }}><RxCross1 /></button>
            </div>
            
            <form id="uploadForm">
                <div className="uploadGroup">
                    <div className="uploadTitle">Video</div>
                    <label className="customUpload">
                        <input type="file" name="video" onChange={handleVideoChange} id="videoUploadInput" className="uploadInput"/>
                        {!video && <FiUpload className="uploadIcon"/>}
                        {!video && <div>Upload Video</div>}
                        {video && <video controls id="videoPreview" ref={videoRef}></video>}
                    </label>
                </div>
                
                <div className="uploadGroup">
                    <div className="uploadTitle">Thumbnail</div>
                    <label className="customUpload">
                        {!image && <AiOutlinePicture className="uploadIcon"/>}
                        {!image && <div>Upload Image</div>}
                        <input type="file" name="image" onChange={handleImageChange} id="imageUploadInput" className="uploadInput"/>
                        <img id="imgPreview" ref={imgRef}/>
                    </label>

                </div>
                
                <div className="uploadGroup">
                    <label htmlFor="titleUploadInput" className="uploadTitle">Title
                    </label>
                    <input
                    type="text"
                    name="title"
                    placeholder="title"
                    onKeyUp={(e) => setTitle(e.target.value)}
                    id="titleUploadInput"
                    placeholder="Add a title that describes your video"
                    maxLength={100}
                    />
                </div>
                
                <div id="modalSubmitButtonContainer">
                    <button type="submit" onClick={(e) => handleForm(e)} id="modalSubmitButton">
                    Submit
                    </button>
                </div>
                
            </form>
        </div>
    )
}