import { useEffect, useRef } from "react";
import Slider from "./Slider";
import "./Slider.css";

export default function VolumeSlider({setVolume}) {
    const sliderRef = useRef();

    const onPositionChangeByDrag = (e, currentPercentage) => {
        let newVolume = currentPercentage / 100;
        if (newVolume <= 0.03) newVolume = 0;
        if (newVolume > 1) newVolume = 1;
        console.log("setting new volume: " + newVolume);
        if (newVolume) setVolume(newVolume);
    }

    const onPositionChangeByClick = (e, urrentPercentage) => {
        const newVolume = currentPercentage / 100;
        console.log("setting new volume: " + newVolume);
        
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