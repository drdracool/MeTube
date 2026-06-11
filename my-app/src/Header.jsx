import { PiYoutubeLogoBold } from "react-icons/pi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState } from "react";
import { IoIosSearch } from "react-icons/io";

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
        navigate(`/results/?${newParams.toString()}`);
    }

    return (
        <div id='headerSection' onClick={() => navigate("/")}>
            <div id="logoSection">
                <PiYoutubeLogoBold/>
                <h1>MeTube</h1>
            </div>
            <form className="searchForm" onSubmit={handleSubmit}>
                <input type="search" name="q" id="search" 
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    minLength={0}
                    required />
                <button type="submit"><IoIosSearch /></button>
            </form>
            
        </div>
    )
}