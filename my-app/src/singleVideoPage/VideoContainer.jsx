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

    const [videoProgress, setVideoProgress] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [isMute, setIsMute] = useState(false);
    const [volume, setVolume] = useState(1);

    useEffect(() => {
        if (isPlaying) {
            videoRef.current.play();
            setVideoProgress(videoRef.current.currentTime);
            startTimer();

        } else {
            videoRef.current.pause();
        }
    }, [isPlaying]);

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
        e.stopPropagation();
        setIsMute(!isMute);
    }

    return (
        <div id="videoContainer" className="true" onClick={handleIsPlayingBezel} ref={containerRef}>
            
            <video 
                src={sourceLink} 
                ref={videoRef}
                onDurationChange={onDurationChangeHandler}
                onEnded={onEnded}
                muted={isMute}
                // autoPlay={true}
            ></video>

            <div id="bezelContainer" ref={iconContainerRef}>
                {isPlaying ? <HiMiniPlay size="35px" /> : <HiMiniPause size="35px" />}
            </div>
            <div className="videoBottom">
                <div className="progressBarContainer">
                    <Slider />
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