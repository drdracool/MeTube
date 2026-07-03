import "./SubscriptionButton.css"
import { GoBell } from "react-icons/go";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

export default function SubscriptionButton({userName, followerName, reset=null}) {
    const [subStatus, setSubStatus] = useState();

    const username = sessionStorage.getItem("username");
    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);

    const toggleSub = async() => {
        {
            try {
                const response = await fetch("http://localhost:8080/toggleFollowing", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: JSON.stringify({"userName": userName, "followerName": followerName})
                });
                
                if (response.status == 401) {
                    navigate("/signin");
                } else if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                } else {
                    const data = await response.text();
                    setSubStatus(data);
                    if (reset) {
                        reset();
                    } 
                }
                
            } catch (error) {
                console.log(error);
            }
        }
    }

    useEffect(() => {
        const handleGetSubStatus = async() => {{
            console.log(userName);
            console.log(followerName);
            try {
                const response = await fetch("http://localhost:8080/isFollowing", {
                    method:"POST",
                    headers: jsonHeaders,
                    body: JSON.stringify({"userName": userName, "followerName": followerName})
                });
                
                if (!response.ok) {
                    throw new Error("Response status: " + response.status);
                }
                const data = await response.json();
                
                switch (data) {
                    case true:
                        setSubStatus(1);
                    case false:
                        setSubStatus(0);
                    default:
                        break;
                }
                setSubStatus(data);
            } catch (error) {
                console.log(error);
            }
        }}

        if (!followerName) {
            setSubStatus(-1);
        } else {
            handleGetSubStatus();
        }
    }, []);
    
    if (subStatus == -1) {
        return <NotSubscribed handleOnClick={redirectToLogin} />;
    } else if (subStatus == 0) {
        return <NotSubscribed handleOnClick={toggleSub} />;
    } else if (subStatus == 1) {
        return <SubscribedFull handleOnClick={toggleSub}/>;
    }
}

export const redirectToLogin = () => {
    var navigate = useNavigate();
    navigate("/signin");
}

const NotSubscribed = ({handleOnClick}) => {
    return (
        <button className="notSubscribedButton videoButton" onClick={handleOnClick}>Subscribe</button>
    )
}

const SubscribedFull = ({handleOnClick}) => {
    return (
        <button className="subScribedLong videoButton" onClick={handleOnClick}>
            <GoBell />
            <span>Subscribed</span>
        </button>
    )
}