import { GiEgyptianProfile } from "react-icons/gi";
import { GoSignOut } from "react-icons/go";
import { useNavigate } from "react-router";
import "./PopUp.css"

export default function PopUp(props) {
    let navigate = useNavigate();

    return (
        <div id="popUpContainer">
            <div id="popUpUserInfoContainer">
                <GiEgyptianProfile id="popUpProfileIcon"/>
                <div id="popUpUserInfo">
                    <div id="popUpUsername">{props.username}</div>
                    <button id="popUpUserPage" onClick={() => {
                        navigate(`/userPage/${props.username}`, { state: { showModalValue: false } });
                    }}>View your channel</button>
                </div>
            </div>
            <div id="popUpSignOutContainer" onClick={() => {
                sessionStorage.clear();
                props.handleLogout();
            }}>
                <div id="popUoSignOutButtonContainer">
                    <GoSignOut id="popUpSignOutIcon"/>
                    <span id="popUpSignOutText">Sign out</span>
                </div>
                
            </div>
        </div>
    )
}