import { useState, useRef, useEffect } from "react";
import { HiMiniPlay, HiMiniPause } from "react-icons/hi2";
import VideoControls from "./VideoControls";
import Slider from "./Slider";


export default function VideoContainer ({videoId}) {

    const sourceLink = "http://localhost:8080/getOneVideo/" + videoId.toString();

    const videoRef = useRef();
    const intervalRef = useRef();
    const iconContainerRef = useRef();
    const containerRef = useRef();

    const [isPlaying, setIsPlaying] = useState(true);
    const [isMute, setIsMute] = useState(false);
    const [volume, setVolume] = useState(0.92);

    useEffect(() => {
        if (isPlaying) {
            videoRef.current.play();

        } else {
            videoRef.current.pause();
        }
    }, [isPlaying]);

    useEffect(() => {
        if (videoRef.current) {
            console.log("3 setting new volume to the video: " + volume);
            videoRef.current.volume = volume;
            console.log("3.5 new video volume: " + videoRef.current.volume);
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

    return (
        <div id="videoContainer" className="true" onClick={handleIsPlayingBezel} ref={containerRef}>
            
            <video 
                src={sourceLink} 
                ref={videoRef}
                muted={isMute}
                // autoPlay={true}
            ></video>

            <div id="bezelContainer" ref={iconContainerRef}>
                {isPlaying ? <HiMiniPlay size="35px" /> : <HiMiniPause size="35px" />}
            </div>
            <div className="videoBottom">
                <div className="progressBarContainer">
                </div>
                <VideoControls 
                    isPlaying={isPlaying}
                    handleIsPlayingButton={handleIsPlayingButton}
                    isMute={isMute} 
                    handleSetMute={handleSetMute}
                    volume={volume}
                    setVolume={setVolume}
                />
            </div>
        </div>
    )
}