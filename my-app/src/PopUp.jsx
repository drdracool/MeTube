import { GiEgyptianProfile } from "react-icons/gi";
import { GoSignOut } from "react-icons/go";
import "./PopUp.css"

export default function PopUp(username, handleLogout) {

    return (
        <div id="popUpContainer">
            <div id="popUpUserInfoContainer">
                <GiEgyptianProfile id="popUpProfileIcon"/>
                <div id="popUpUserInfo">
                    <div id="popUpUsername">{username.username}</div>
                    <button id="popUpUserPage">View your channel</button>
                </div>
            </div>
            <div id="popUpSignOutContainer">
                <GoSignOut id="popUpSignOutIcon"/>
                <span id="popUpSignOutText">Sign out</span>
            </div>
        </div>
    )
}