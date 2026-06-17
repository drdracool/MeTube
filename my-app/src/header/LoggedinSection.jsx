import { useNavigate } from "react-router";
import { FaPlus } from "react-icons/fa6";
import { GiEgyptianProfile } from "react-icons/gi";
import PopUp from "./PopUp";
import { useState } from "react";

export default function LoggedinSection ({username, handleLogout}) {
    let navigate = useNavigate();
    const [showPopUp, setShowPopUp] = useState(false);

    function togglePopUp () {
        setShowPopUp(!showPopUp);
    }

    return (
         <div id="LoggedinSectionWrapper">
            <button id="createButton" onClick={() => {
                navigate("/upload")
            }}><FaPlus id="createIcon"/>Create</button>
            <button id="profileButton" onClick={togglePopUp}><GiEgyptianProfile id="profileIcon"/></button>
            {showPopUp && <PopUp username={username} handleLogout={handleLogout}/>}
        </div>
    )
}