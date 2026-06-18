import Header from "../header/Header"
import { useState } from "react"
import "./UploadModal.css"
import { RxCross1 } from "react-icons/rx";
import { FiUpload } from "react-icons/fi";
import { AiOutlinePicture } from "react-icons/ai";

export default function UploadModal({setShowModal}) {
    const [title, setTitle] = useState("");
    const [video, setVideo] = useState("");
    const [image, setImage] = useState("");

    function handleForm(e) {
        e.preventDefault();

        const username = sessionStorage.getItem("username");

        const data = new FormData();
        data.append("video", video);
        data.append("title", title);
        data.append("creatorName", username);
        data.append("thumbnail", image)

        fetch("http://localhost:8080/upload", {
            method: "POST",
            body: data,
        });
    }

    function handleVideoChange(e) {
        if (e.target.files && e.target.files[0]) setVideo(e.target.files[0]);
    }

    function handleImageChange(e) {
        if (e.target.files && e.target.files[0]) setImage(e.target.files[0]);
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
                        <FiUpload className="uploadIcon"/>
                        <div>Upload Video</div>
                    </label>
                </div>
                
                <div className="uploadGroup">
                    <div className="uploadTitle">Thumbnail</div>
                    <label className="customUpload">
                        <input type="file" name="image" onChange={handleImageChange} id="imageUploadInput" className="uploadInput"/>
                        <AiOutlinePicture className="uploadIcon"/>
                        <div>Upload Image</div>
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
                    />
                </div>
                
                <div id="modalSubmitButtonContainer">
                    <button type="submit" Click={(e) => handleForm(e)} id="modalSubmitButton">
                    Submit
                    </button>
                </div>
                
            </form>
        </div>
    )
}