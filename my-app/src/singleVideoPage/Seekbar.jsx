import { useEffect, useRef } from "react";
import Slider from "./Slider";
import "./Slider.css";

export default function Seekbar({currentTime, totalDuration, isSeeking, setCurrentTime, setIsSeeking}) {
    const sliderRef = useRef();

    useEffect(() => {
        const slider = sliderRef.current;
        if (slider && !isSeeking) {
            const newPosPercentage = (currentTime / totalDuration) * 100;
            sliderRef.current.updateSliderFill(newPosPercentage);
        } 
    }, [currentTime, isSeeking])

    const handleMouseUp = () => {
        console.log("detect mouseup");
        
        setIsSeeking(false);
    }

    const onPositionChangeByClick = (currentPercentage) => {
        let newCurrentTime = (currentPercentage * totalDuration) / 100;
        newCurrentTime.toFixed(2);
        setCurrentTime(newCurrentTime);
        setIsSeeking(true);
    }

    const onPositionChangeByDrag = (completedPercentage) => {
        let newCurrentTime = (completedPercentage * totalDuration) / 100;
        newCurrentTime.toFixed(4);
        setCurrentTime(newCurrentTime);
        setIsSeeking(true);
    }

    return (
        <div className="seekBarContainer">
            <Slider ref={sliderRef} 
            onClick={onPositionChangeByClick} 
            onMouseUp={handleMouseUp}
            onDrag={onPositionChangeByDrag}
            onDragEnd={handleMouseUp}/>
        </div>
    )
}