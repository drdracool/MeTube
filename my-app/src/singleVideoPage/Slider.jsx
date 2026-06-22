import { useRef } from "react";
import "./Slider.css";

export default function Slider() {
    const rootRef = useRef();

    const handleThumbMouseDown = () => {
        if (rootRef.current) rootRef.current.setAttribute("data-dragging", "true");
    }

    const handleContainerMouseUp = () => {
        if (rootRef.current) rootRef.current.removeAttribute("data-dragging", "true");
    }

    const updateSliderFill = (e) => {
        const elem = rootRef.current;
        if (elem) {
            const rect = elem.getBoundingClientRect();
            const fillWidth = computeWidth(e.pageX, rect.left, rect.right - rect.left);
            // if (fillWidth < 0) return 0;
            // if (fillWidth > 100) return 100;
            if (fillWidth < 0 || fillWidth > 100) { // limit
                return;
            }
            rootRef.current?.style.setProperty("--slider-fill", `${fillWidth}%`);
            return fillWidth;
        }
    }

    const handleClick = (e) => {
        if(rootRef.current) {
            updateSliderFill(e);
        }
    }

    const handleContainderMouseMove = (e) => {
        if (rootRef.current?.getAttribute("data-dragging")) {
            updateSliderFill(e);
        }
    }

    return(
        <div className="slider" ref={rootRef} onMouseUp={handleContainerMouseUp} onMouseMove={handleContainderMouseMove}>
            <div className="slider-track" onClick={handleClick}></div>
            <div className="slider-fill"></div>
            <div className="slider-thumb" onMouseDown={handleThumbMouseDown}></div>
        </div>
    )
}

const computeWidth = (xDistance, left, totalWidth) => ((xDistance - left) / totalWidth) * 100;
