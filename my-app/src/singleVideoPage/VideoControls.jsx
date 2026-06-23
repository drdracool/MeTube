import { FaExpand } from "react-icons/fa6";
import { IoVolumeMedium, IoVolumeMute } from "react-icons/io5";
import { TbViewportWide } from "react-icons/tb";
import { HiMiniPlay, HiMiniPause } from "react-icons/hi2";
import { useEffect, useRef } from "react";
import VolumeSlider from "./VolumeSlider";
import "./VideoControls.css";

export default function VideoControls({isPlaying, handleIsPlayingButton, isMute, handleSetMute, volume, setVolume}) {
    const outerBarRef = useRef();
    const innerBarRef = useRef();
    const muteRef = useRef();

    useEffect(() => {
        if (volume > 0.5) {
            outerBarRef.current.style.opacity = 1;
        } else if (volume > 0.3) {
            outerBarRef.current.style.opacity = 0;
            innerBarRef.current.style.opacity = 1;
        } else {
            innerBarRef.current.style.opacity = 0;
        }

        if (volume < 0.09 || isMute) {
            muteRef.current.style.opacity = 1;
        } else {
            muteRef.current.style.opacity = 0;
        }
    }, [volume, isMute])

    return (
        <div className="videoControls" >
            <div className="leftControls">
                <button className="videoControlbutton" onClick={handleIsPlayingButton}>
                    {isPlaying ? <HiMiniPause /> : <HiMiniPlay />}
                </button>
                
                <div className="volumeControl">
                    <svg
                        className="volumeIcon"
                        stroke="currentColor"
                        fill="currentColor"
                        strokeWidth="0"
                        viewBox="0 0 45 24"
                        height="24px"
                        xmlns="http://www.w3.org/2000/svg"
                        onClick={handleSetMute}
                    >
                        <path d="M4 17h2.697L14 21.868V2.132L6.697 7H4c-1.103 0-2 .897-2 2v6c0 1.103.897 2 2 2z" />

                        <path className="outer-bar volumeControlPath"
                            ref={outerBarRef}
                            d="M16,21c3.527-1.547 5.999-4.909 5.999-9S19.527 4.547 16 3v2c2.387 1.386 3.999 4.047 3.999 7S18.387 17.614 16 19v2z"/>
                        
                        <path className="inner-bar volumeControlPath"
                            ref={innerBarRef}
                            d="M16 7v10c1.225-1.1 2-3.229 2-5s-.775-3.9-2-5z"/>

                            
                        <path strokeWidth="2" ref={muteRef} className="volumeControlPath"
                            d={volume < 0.09 || isMute ? "M1 1L45 50" : "M1 1L0 0"}
                        />
                    </svg>
                    <VolumeSlider setVolume={setVolume}/>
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
    )
}