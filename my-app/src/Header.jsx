import { PiYoutubeLogoBold } from "react-icons/pi";
import { useNavigate, useSearchParams } from 'react-router';
import { useEffect, useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { BsPersonCircle } from "react-icons/bs";
import { RxCross1 } from "react-icons/rx";
import { GiEgyptianProfile } from "react-icons/gi";
import { FaPlus } from "react-icons/fa6";
import './Header.css'
import PopUp from "./PopUp";

export default function Header() {
    let navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [input, setInput] = useState(searchParams.get('search') || '');
    const [username, setUsername] = useState("");
    const [showPopUp, setShowPopUp] = useState(false);

    useEffect(() => {
        const username = sessionStorage.getItem("username");
        if (username) {
            setUsername(username);
        }
    }, [username])

    function togglePopUp () {
        console.log("togglePopUp called");
        setShowPopUp(!showPopUp);
    }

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

    const handleLogout = () => {
        setUsername("");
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
                        <button id="clearButton" onClick={clearFilters}><RxCross1 /></button>
                    </form>
                    
                </div>
                <div id="searchButtonContainer">
                    <button type="submit" id="searchButton" form="searchForm" onClick={handleSubmit}><IoIosSearch /></button>
                </div>
                
            </div>
            <div id="headEnd">
                {username 
                ? <LoggedinSection username={username} handleLogout={handleLogout} togglePopUp={togglePopUp} showPopUp={showPopUp}/>
                : <button id="signInButton" onClick={() => {
                    console.log("clicked")
                    navigate("/signin")
                    }}><BsPersonCircle id="signInIcon"/> Sign in</button>}
                
            </div>
            
        </div>
    )
}

const LoggedinSection = ({username, handleLogout, togglePopUp, showPopUp}) => {
    return (
         <div id="LoggedinSectionWrapper">
            <button id="createButton"><FaPlus id="createIcon"/>Create</button>
            <button id="profileButton" onClick={togglePopUp}><GiEgyptianProfile id="profileIcon"/></button>
            {showPopUp && <PopUp username={username} handleLogout={handleLogout}/>}
            
            {/* <button id="LoggedinSectionButton" onClick={() => {
                sessionStorage.clear();
                handleLogout();
            }}>log out</button> */}
        </div>
        
    )
}