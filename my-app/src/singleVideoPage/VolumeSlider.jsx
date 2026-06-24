import { useEffect, useRef } from "react";
import Slider from "./Slider";
import "./Slider.css";

export default function VolumeSlider({setVolume, volume, isMute}) {
    const sliderRef = useRef();

    const onPositionChangeByDrag = (currentPercentage) => {
        let newVolume = currentPercentage / 100;
        if (newVolume <= 0.03) newVolume = 0;
        if (newVolume > 1) newVolume = 1;
        if (newVolume) setVolume(newVolume);
    }

    const onPositionChangeByClick = (currentPercentage) => {
        const newVolume = currentPercentage / 100;
        
        if (newVolume) setVolume(newVolume);
    }

    useEffect(() => {
        if (sliderRef.current) {
            if (isMute) {
                sliderRef.current.updateSliderFill(0);
            } else {
                sliderRef.current.updateSliderFill(volume * 100);
            }
        }
    }, [isMute])

    return (
        <div className="volumeSliderContainer">
            <Slider ref={sliderRef} onClick={onPositionChangeByClick} onDrag={onPositionChangeByDrag}/>
        </div>
    )

}