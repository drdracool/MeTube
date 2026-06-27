import { useState, useRef, useEffect } from "react";
import { HiMiniPlay, HiMiniPause } from "react-icons/hi2";
import VideoControls from "./VideoControls";
import Slider from "./Slider";
import { LiaGalacticRepublic } from "react-icons/lia";
import "./VideoContainer.css";


export default function VideoContainer ({videoId}) {

    const sourceLink = "http://localhost:8080/getOneVideo/" + videoId.toString();

    const videoRef = useRef();
    const intervalRef = useRef();
    const iconContainerRef = useRef();
    const containerRef = useRef();

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMute, setIsMute] = useState(false);
    const [volume, setVolume] = useState(0.92);

    const [totalDuration, setTotalDuration] = useState(0);
    const [currentTime, setCurrentTime] = useState(0);
    const [isSeeking, setIsSeeking] = useState(false);

    useEffect(() => {
        if (isPlaying) {
            videoRef.current.play();
        } else {
            videoRef.current.pause();
        }
    }, [isPlaying]);

    const handleOnLoad = () => {
        setTotalDuration(videoRef.current.duration);
    }

    const handleTimeUpdate = () => {
        if (videoRef.current && isPlaying && !isSeeking) {
            setCurrentTime(videoRef.current.currentTime);
        }
    }

    useEffect(() => {
        const video = videoRef.current;
        if (video && (isSeeking || !isPlaying)) {
            video.currentTime = currentTime;
        }
    }, [currentTime, isSeeking])

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.volume = volume;
            if (volume > 0.03) {
                setIsMute(false);
            } else {
                setIsMute(true);
            }
        }
    }, [volume])

    const handleIsPlayingBezel = () => {
        setIsPlaying(!isPlaying);
        if (iconContainerRef.current) {
            iconContainerRef.current.style.display = "block";
        }

        const timerId = setTimeout(() => {
            if (iconContainerRef.current) {
                iconContainerRef.current.style.display = "none";
            }
        }, 500);
        
        containerRef.current.classList.remove(`${isPlaying}`);
        containerRef.current.classList.add(`${!isPlaying}`);

        return () => {
            clearTimeout(timerId);
        };
    }

    const handleIsPlayingButton = (e) => {
        e.stopPropagation();
        setIsPlaying(!isPlaying)
        
        containerRef.current.classList.remove(`${isPlaying}`);
        containerRef.current.classList.add(`${!isPlaying}`);
    }

    const handleSetMute = (e) => {
        if (!isMute) {
            videoRef.current.volume = 0;
        } else {
            videoRef.current.volume = volume;
        }
        setIsMute(!isMute);
    }

    const handleFullScreenRequest = (e) => {
        videoRef.current.requestFullscreen();
    }

    return (
        <div id="videoContainer" className="true" onClick={handleIsPlayingBezel} ref={containerRef}>
            
            <video 
                src={sourceLink} 
                ref={videoRef}
                muted={isMute}
                onLoadedMetadata={handleOnLoad}
                onTimeUpdate={handleTimeUpdate}
                // autoPlay={true}
            ></video>

            <div id="bezelContainer" ref={iconContainerRef}>
                {isPlaying ? <HiMiniPlay size="35px" /> : <HiMiniPause size="35px" />}
            </div>
            <div className="videoBottom">
                <VideoControls 
                    isPlaying={isPlaying}
                    handleIsPlayingButton={handleIsPlayingButton}
                    isMute={isMute} 
                    handleSetMute={handleSetMute}
                    volume={volume}
                    setVolume={setVolume}
                    currentTime={currentTime}
                    totalDuration={totalDuration}
                    isSeeking={isSeeking}
                    setCurrentTime={setCurrentTime}
                    setIsSeeking={setIsSeeking}
                    handleFullScreenRequest={handleFullScreenRequest}
                />
            </div>
        </div>
    )
}