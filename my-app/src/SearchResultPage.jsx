import './SearchResultPage.css';
import { GiEgyptianProfile } from "react-icons/gi";
import { useNavigate, useSearchParams } from 'react-router';
import { useState, useEffect } from 'react';
import { search } from './api';

export default function SearchResultPage(){
    let [searchParams] = useSearchParams();
    const [videoInfos, setVideoInfos] = useState([]);

    useEffect(() => {
        const handleSearch = async() => {
            try {
                const queryString = searchParams.toString();
                const response = await fetch(`http://localhost:8080/search?${queryString}`);
                const data = await response.json();
                setVideoInfos(data);
            } catch (error) {
                console.log(error)
            }
        }
        handleSearch();
    }, [searchParams])

    function handleSearch() {
    search()
        .then(result => {
        console.log(result);
        setVideoInfos(result);
        })
    }

    return (
        // <div id='content'>
        //     <Header />
        //     {videoInfos.map((videoInfo) => {
        //         return <SearchResultPage key={videoInfo.id} videoInfo={videoInfo} />
        //     })}
        // </div>
        <div>
      <p>
        You searched for <i>{searchParams.get("search")}</i>
      </p>
    </div>
        
    )
}

