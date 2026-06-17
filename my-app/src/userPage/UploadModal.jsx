import Header from "../header/Header"
import { useState } from "react"
import "./UploadModal.css"
import { RxCross1 } from "react-icons/rx";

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
                <label htmlFor="videoUploadInput" id="videoUploadLabel">Video</label>
                <input type="file" name="video" onChange={handleVideoChange} id="videoUploadInput"/>
                <label htmlFor="imageUploadInput" id="imageUploadLabel">Thumbnail</label>
                <input type="file" name="image" onChange={handleImageChange} id="imageUploadInput"/>
                <label htmlFor="titleUploadInput" id="titleUploadLabel">Title
                </label>
                <input
                type="text"
                name="title"
                placeholder="title"
                onKeyUp={(e) => setTitle(e.target.value)}
                id="titleUploadInput"
                />
                
                
                
                <button type="submit" onClick={(e) => handleForm(e)}>
                Submit
                </button>
            </form>
        </div>
    )
}