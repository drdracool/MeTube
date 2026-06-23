import { useEffect, useRef } from "react";
import Slider from "./Slider";
import "./Slider.css";

export default function VolumeSlider({setVolume}) {
    const sliderRef = useRef();

    const onPositionChangeByDrag = (currentPercentage) => {
        let newVolume = currentPercentage / 100;
        if (newVolume <= 0.03) newVolume = 0;
        if (newVolume > 1) newVolume = 1;
        console.log("2 setting new volume: " + newVolume);
        if (newVolume) setVolume(newVolume);
    }

    const onPositionChangeByClick = (currentPercentage) => {
        const newVolume = currentPercentage / 100;
        console.log("2 setting new volume: " + newVolume);
        
        if (newVolume) setVolume(newVolume);
    }

    useEffect(() => {
        if (sliderRef.current) {
            sliderRef.current.updateSliderFill(92);
        }
    }, [])

    return (
        <div className="volumeSliderContainer">
            <Slider ref={sliderRef} onClick={onPositionChangeByClick} onDrag={onPositionChangeByDrag}/>
        </div>
    )

}