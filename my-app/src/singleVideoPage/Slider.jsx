import { forwardRef, Ref, useRef, useImperativeHandle, createElement, useState } from "react";
import "./Slider.css";

export default function Slider ({ref, onClick, onDrag, onDragEnd}) {
    useImperativeHandle(ref, () => { 
        return { 
            updateSliderFill(percentageCompleted){ 
                rootRef.current?.style.setProperty( "--slider-fill", `${percentageCompleted}%` );
            }
        }; 
    }, []); 

    const [showModal, setShowModal] = useState(false);

    const rootRef = useRef();

    const handleThumbMouseDown = () => { 
        setShowModal(true);
    }

    const handleContainerMouseUp = () => {
        console.log("detect mouseup");
        
        if (onDragEnd) onDragEnd();
        setShowModal(false);
    }

    function updateSliderFillByEvent (e) {
        const elem = rootRef.current;
        if (elem) {
            const rect = elem.getBoundingClientRect();
            const fillWidth = computeWidth(e.pageX, rect.left, rect.right - rect.left);
            if (fillWidth < 0) return 0;
            if (fillWidth > 100) return 100;

            rootRef.current?.style.setProperty("--slider-fill", `${fillWidth}%`);
            return fillWidth;
        }
    }

    const handleClick = (e) => {
        if(showModal) {
            const width = updateSliderFillByEvent(e);
            onClick?.(width);
        }
    }

    const handleContainerMouseMove = (e) => {
        if (showModal) {
            console.log("showModal inside handleContainerMouseMove: " + showModal);
            const width = updateSliderFillByEvent(e);
            onDrag?.(width);
        }
    }

    return(
        <div className="slider" ref={rootRef} onMouseMove={handleContainerMouseMove} onMouseUp={handleContainerMouseUp}>
            {showModal && <div className="fullScreenModal"></div>}
            <div className="sliderTrackContainer" onClick={handleClick}>
                <div className="slider-track"></div>
                <div className="slider-fill"></div>
            </div>
            
            <div className="slider-thumb" onMouseDown={handleThumbMouseDown}></div>
        </div>
    )
}

const computeWidth = (xDistance, left, totalWidth) => ((xDistance - left) / totalWidth) * 100;

