import { useEffect, useRef } from "react";
import Slider from "./Slider";

export default function VolumeSlider({setVolume}) {
    const sliderRef = useRef();

    const onPositionChangeByDrag = (currentPercentage) => {
        let newVolume = currentPercentage / 100;
        if (newVolume <= 0.03) newVolume = 0;
        if (newVolume > 1) newVolume = 1;
        setVolumn(newVolume);
    }

    const onPositionChangeByClick = (currentPercentage) => {
        const newVolume = currentPercentage / 100;
        setVolume(newVolume);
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