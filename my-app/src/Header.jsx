import { PiYoutubeLogoBold } from "react-icons/pi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState } from "react";
import { IoIosSearch } from "react-icons/io";
import { BsPersonCircle } from "react-icons/bs";
import { RxCross1 } from "react-icons/rx";
import './Header.css'

export default function Header() {
    let navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const [input, setInput] = useState(searchParams.get('search') || '');

    const handleSubmit = (e) => {
        e.preventDefault();
        const newParams = new URLSearchParams(searchParams);
        if (input.trim()) {
            newParams.set('search', input);
        } else {
            newParams.delete('search');
        }
        setSearchParams(newParams);
        if (newParams.size > 0) {
            console.log(newParams);
            
            navigate(`/results/?${newParams.toString()}`);
        }
        
    }

    const clearFilters = () => {
        setSearchParams({});
        setInput("");
    }

    return (
        <div id='headerSection' onClick={() => navigate("/")}>
            <div id="headerStart">
                <PiYoutubeLogoBold/>
                <h1>MeTube</h1>
            </div>
            <div id="headCenter">
                <div id="searchBoxContainer">
                    <form id="searchForm" onSubmit={handleSubmit}>
                        <input type="search" name="q" id="searchInput" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            minLength={0}
                            placeholder="Search"
                        />
                        <button id="clearButton" onClick={clearFilters}><RxCross1 /></button>
                    </form>
                    
                </div>
                <div id="searchButtonContainer">
                    <button type="submit" id="searchButton"><IoIosSearch /></button>
                </div>
                
            </div>
            <div id="headEnd">
                <button id="signIn"><BsPersonCircle /> Sign in</button>
            </div>
            
        </div>
    )
}