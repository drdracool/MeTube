import { PiYoutubeLogoBold } from "react-icons/pi";
import { useNavigate, useSearchParams, useLocation } from 'react-router';
import { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { BsPersonCircle } from "react-icons/bs";
import { RxCross1 } from "react-icons/rx";
import { GiEgyptianProfile } from "react-icons/gi";

import './Header.css'
import PopUp from "./PopUp";
import LoggedinSection from "./LoggedinSection";

export default function Header({setShowModal=null}) {
    let navigate = useNavigate();
    const location = useLocation();
    const [searchParams, setSearchParams] = useSearchParams();
    const [input, setInput] = useState(searchParams.get('search') || '');
    const [username, setUsername] = useState("");

    const token = sessionStorage.getItem("token");
    const jsonHeaders = new Headers;
    jsonHeaders.append("Content-Type", "application/json");
    jsonHeaders.set("token", token);
    jsonHeaders.set("username", username);
    
    useEffect(() => {
        const username = sessionStorage.getItem("username");
        if (username) {
            setUsername(username);
        }
    }, [username])

    function isLoggedIn() {
        const username = sessionStorage.getItem("username");
        if (username) {
            setUsername(username);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        const newParams = new URLSearchParams(searchParams);
        if (input.trim()) {
            newParams.set('search', input);
            setSearchParams(newParams);
            if (newParams.size > 0) {
                console.log(newParams.get("search"))
                navigate(`/results/?${newParams.toString()}`);
            }
        } else {
            newParams.delete('search');
        }
    }

    const clearFilters = (e) => {
        e.preventDefault();
        setInput("");
    }

    const handleLogout = async() => {
        console.log("Signing out");
        
        setUsername("");
        sessionStorage.clear();
        
        if (location.pathname.substring(0, 9) == "/userPage") {
            navigate("/signin");
        } else {
            window.location.reload(); 
        }

        try {
            const response = await fetch("http://localhost:8080/logOut", {
                method:"GET",
                headers: jsonHeaders,
            });
            if (response.status == 401) {
                navigate("/signin");
            } else if (!response.ok) {
                throw new Error("Response status: " + response.status);
            } 
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div id='headerSection'>
            <div id="headerStart" onClick={() => navigate("/")}>
                <PiYoutubeLogoBold/>
                <h1>MeTube</h1>
            </div>
            <div id="headCenter">
                <div id="searchBoxContainer">
                    <IoIosSearch id="searchIcon"/>
                    <form id="searchForm" onSubmit={handleSubmit}>
                        <input type="search" name="q" id="searchInput" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            minLength={0}
                            placeholder="Search"
                            onKeyDown={(e) => {
                                if (e.key == "Enter") {handleSubmit(e);};
                            }}
                        />
                        {input && <button id="clearButton" onClick={clearFilters}><RxCross1 /></button>}
                        
                    </form>
                    
                </div>
                <div id="searchButtonContainer">
                    <button type="submit" id="searchButton" form="searchForm" onClick={handleSubmit}><IoIosSearch /></button>
                </div>
                
            </div>
            <div id="headEnd">
                {username 
                ? <LoggedinSection username={username} handleLogout={handleLogout} setShowModal={setShowModal}/>
                : <button id="signInButton" onClick={() => {
                    navigate("/signin")
                    }}><BsPersonCircle id="signInIcon"/> Sign in</button>}
                
            </div>
            
        </div>
    )
}

