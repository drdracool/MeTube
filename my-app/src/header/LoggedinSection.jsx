import { useNavigate } from "react-router";
import { FaPlus } from "react-icons/fa6";
import { GiEgyptianProfile } from "react-icons/gi";
import PopUp from "./PopUp";
import { useState } from "react";
import UploadModal from "../userPage/UploadModal";

export default function LoggedinSection ({username, handleLogout, setShowModal}) {
    let navigate = useNavigate();
    const [showPopUp, setShowPopUp] = useState(false);
    

    function togglePopUp () {
        setShowPopUp(!showPopUp);
    }

    return (
         <div id="LoggedinSectionWrapper">
            <button id="createButton" onClick={() => {
                if (window.location.pathname != "/userPage") {
                    navigate(`/userPage/${username}`, { state: { showModalValue: true } });
                } 
                setShowModal(true);
            }}><FaPlus id="createIcon"/>Create</button>
            <button id="profileButton" onClick={togglePopUp}><GiEgyptianProfile id="profileIcon"/></button>
            {showPopUp && <PopUp username={username} handleLogout={handleLogout}/>}
            
        </div>
    )
}