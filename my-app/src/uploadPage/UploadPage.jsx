import Header from "../header/Header"
import { useState } from "react"
export default function UploadPage() {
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
        <div id='bodyContent'>
            <Header />
            <div id='content'>
                <form id="uploadForm">
                    <input
                    type="text"
                    name="title"
                    placeholder="title"
                    onKeyUp={(e) => setTitle(e.target.value)}
                    />
                    
                    <input type="file" name="video" onChange={handleVideoChange} />
                    <input type="file" name="image" onChange={handleImageChange} />
                    <button type="submit" onClick={(e) => handleForm(e)}>
                    Submit
                    </button>
                </form>
            </div>
        </div>
    )
}