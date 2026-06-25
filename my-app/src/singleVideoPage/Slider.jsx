import { forwardRef, Ref, useRef, useImperativeHandle } from "react";
import "./Slider.css";

export default function Slider ({ref, onClick, onDrag, onDragEnd}) {
    useImperativeHandle(ref, () => { 
        return { 
            updateSliderFill(percentageCompleted){ 
                rootRef.current?.style.setProperty( "--slider-fill", `${percentageCompleted}%` );
            }
        }; 
    }, []); 

    const rootRef = useRef();

    const handleThumbMouseDown = () => { 
        if (rootRef.current) rootRef.current.setAttribute("data-dragging", "true");
    }

    const handleContainerMouseUp = () => {
        if (rootRef.current) rootRef.current.removeAttribute("data-dragging", "true");
        if (onDragEnd) onDragEnd();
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
        if(rootRef.current) {
            const width = updateSliderFillByEvent(e);
            console.log("1 the calculated slider fill width is: " + width);
            
            onClick?.(width);
        }
    }

    const handleContainerMouseMove = (e) => {
        if (rootRef.current?.getAttribute("data-dragging")) {
            const width = updateSliderFillByEvent(e);
            onDrag?.(width);
        }
    }

    return(
        <div className="slider" ref={rootRef} onMouseUp={handleContainerMouseUp} onMouseMove={handleContainerMouseMove}>
            <div className="sliderTrackContainer" onClick={handleClick}>
                <div className="slider-track"></div>
                <div className="slider-fill"></div>
            </div>
            
            <div className="slider-thumb" onMouseDown={handleThumbMouseDown}></div>
        </div>
    )
}

const computeWidth = (xDistance, left, totalWidth) => ((xDistance - left) / totalWidth) * 100;

