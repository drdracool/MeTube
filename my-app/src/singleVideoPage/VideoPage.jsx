import { useParams } from "react-router";
import { useState, useRef, useEffect } from "react";
import './VideoPage.css';
import Header from '../header/Header'
import { FaCirclePlay, FaRegCirclePause, FaExpand } from "react-icons/fa6";
import { TbViewportWide } from "react-icons/tb";
import { IoVolumeMedium, IoVolumeMute } from "react-icons/io5";

export default function VideoPage() {
    const { videoId } = useParams();
    const sourceLink = "http://localhost:8080/getOneVideo/" + videoId.toString();

    const videoRef = useRef();
    const intervalRef = useRef();
    


    const [videoProgress, setVideoProgress] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMute, setIsMute] = useState(false);

    const onDurationChangeHandler = e => { const seconds = Math.floor(e.target.duration); setDuration(seconds); };
    const onEnded = () => { clearInterval(intervalRef.current);};
    const startTimer = () => {
        clearInterval(intervalRef.current);

        intervalRef.current = setInterval(() => {
        if (videoRef.current) {
            setVideoProgress(videoRef.current.currentTime);
        }
        }, [1000]);
    };

    const onScrub = value => {
        clearInterval(intervalRef.current);
        videoRef.current.currentTime = value;
        setVideoProgress(videoRef.current.currentTime);
    }

    const onScrubEnd = () => {
        if (!isPlaying) {
            setIsPlaying(true);
        }
        startTimer();
    }

    useEffect(() => {
        if (isPlaying) {
            videoRef.current.play();
            setVideoProgress(videoRef.current.currentTime);
            startTimer();

        } else {
            videoRef.current.pause();
        }
    }, [isPlaying]);

    return (
        <div id='bodyContent'>
            <Header setShowModal={() => {return;}} />
            <div id="content">
                <div id="videoContainer">
                    <video 
                        src={sourceLink} 
                        ref={videoRef}
                        onDurationChange={onDurationChangeHandler}
                        onEnded={onEnded}
                        muted={isMute}
                        // autoPlay={true}
                    ></video>
                    <div className="videoBottom">
                        <div className="progressBarContainer">
                            <div className="progressBar"></div>
                        </div>
                        <div className="videoControls" >
                            <div className="leftControls">
                                {isPlaying ? 
                                <button className="pauseButton videoControlButton" onClick={() => {
                                    setIsPlaying(false);
                                }}><FaRegCirclePause /></button> 
                                : <button className="playButton videoControlButton" onClick={() => {
                                    setIsPlaying(true);
                                } }><FaCirclePlay /></button> }
                                
                                <span className="volumnArea"></span>
                                <div className="muteButton videoControlButton">
                                    {isMute ? <button className="muteIcon" onClick={() => {setIsMute(true)}}><IoVolumeMute /></button>
                                    : <button className="volumnIcon" onClick={() => {setIsMute(false)}}><IoVolumeMedium /></button>}
                                    
                                </div>
                                <div className="volumnPanel" role="slider" aria-valuemin="0" aria-valuemax="100" aria-valuenow="92">
                                    <div className="volumnSlider">
                                        <div className="volumnSliderHandle"></div>
                                    </div>
                                </div>
                                <div className="timeDisplay">
                                    <div className="timeContents">
                                        <span className="timeCurrent"></span>
                                        <span className="timeSeparator">/</span>
                                        <span className="timeDuration"></span>
                                    </div>
                                </div>
                            </div>
                            <div className="rightControlsRight">
                                <button className="cinemaButton videoControlButton"><TbViewportWide /></button>
                                <button className="fullScreenButton videoControlButton"><FaExpand /></button>
                            </div>
                            
                        </div>
                    

                    </div>
                </div>

                
            </div>
        </div>
    )
}