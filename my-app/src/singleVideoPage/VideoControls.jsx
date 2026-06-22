import { FaCirclePlay, FaRegCirclePause, FaExpand } from "react-icons/fa6";
import { IoVolumeMedium, IoVolumeMute } from "react-icons/io5";
import { TbViewportWide } from "react-icons/tb";


export default function VideoControls({isPlaying, handleIsPlayingButton, isMute, setIsMute}) {

    return (
        <div className="videoControls" >
            <div className="leftControls">
                {isPlaying ? 
                <button className="pauseButton videoControlButton" onClick={handleIsPlayingButton}><FaRegCirclePause /></button> 
                : <button className="playButton videoControlButton" onClick={handleIsPlayingButton}><FaCirclePlay /></button> }
                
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
    )
}