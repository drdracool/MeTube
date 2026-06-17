import './SearchResultPage.css';
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import Header from '../header/Header'
import SearchResultVideoCard from './SearchResultVideoCard';

export default function SearchResultPage(){
    let [searchParams] = useSearchParams();
    const [videoInfos, setVideoInfos] = useState([]);

    useEffect(() => {
        const handleSearch = async() => {
            try {
                const keyword = searchParams.toString();
                const response = await fetch(`http://localhost:8080/search?${keyword}`);
                const data = await response.json();
                setVideoInfos(data);
            } catch (error) {
                console.log(error)
            }
        }
        handleSearch();
    }, [searchParams])

    return (
        <div id='bodyContent'>
              <Header setShowModal={() => {return;}}/>
            <div id='content'>
                <div id="resultList">
                    {videoInfos?.map((videoInfo) => {
                        return <SearchResultVideoCard key={videoInfo.id} videoInfo={videoInfo} />
                    })}
                </div>
                
            </div>
        </div>
    )
}

