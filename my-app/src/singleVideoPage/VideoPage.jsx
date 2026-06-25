import { useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import './VideoPage.css';
import Header from '../header/Header'
import VideoControls from "./VideoControls";
import VideoContainer from "./VideoContainer";

export default function VideoPage() {
    const { videoId } = useParams();

    return (
        <div id='bodyContent'>
            <Header setShowModal={() => {return;}} />
            <div id="content">
                
            <VideoContainer videoId={videoId}/>
                
            </div>
        </div>
    )
}

