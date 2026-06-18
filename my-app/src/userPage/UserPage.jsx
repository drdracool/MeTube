import { useState } from "react"
import Header from "../header/Header"
import UploadModal from "./UploadModal"
import { useLocation } from "react-router";

export default function UserPage() {
    const {state} = useLocation();
    const [showModal, setShowModal] = useState(state.showModalValue);
    const [videoInfos, setVideoInfos] = useState();
    
    useEffect(() => {
        handleGetAllVideoInfo();
    }, [])

    function handleGetAllVideoInfo() {
    getAllVideoInfo()
        .then(result => {
        setVideoInfos(result);
        })
    }
    
    return (
        <div id='bodyContent'>
            <Header setShowModal={setShowModal}/>
            <div id='content'>
                {showModal && <UploadModal setShowModal={setShowModal}/>}
            </div>
        </div>
    )
    
}