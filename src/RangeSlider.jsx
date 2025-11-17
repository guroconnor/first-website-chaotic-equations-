import React, { useState, useEffect, useRef} from "react";

function RangeSlider({min, max, value, step,onValueChange}) {
    const[sliderRange, setSliderRange] = useState(value);
    const[inputValue, setInputValue] = useState(value);
    const sliderRef = useRef(null);

function handleSliderInput() {
    const value = sliderRef.current.value;
    //Get range between max & min values
    const range = max - min;
    //Get distance between value and min value
    const distance = sliderRef.current.value - min;
    //Turn into percentage
    const percentage = (distance / range ) * 100;
    //Set slider range to percentage
    setSliderRange(percentage);
    //Set input value for number input to slider value
    setInputValue(value);
    const numericValue = Number(sliderRef.current.value);
    onValueChange(numericValue)
}



function handleNumberInput(e) {
    //Set number input value to a new variable
    const newValue = parseInt(e.target.value);
    //Check if it's below the min value
    if(newValue < min) {
        //Set it to the min value
        setInputValue(min)
        const numericValue = Number(sliderRef.current.value);
        onValueChange(numericValue)
        //Set slider to the beginning
        setSliderRange(0)
        //Check if it's above the max value
    } else if (newValue > max) {
        //Set it to the max value
        setInputValue(max)
        const numericValue = Number(sliderRef.current.value);
        onValueChange(numericValue)
        //Set slider to the end
        setSliderRange(100)
    } else {
        //Set number input value to the new variable
        setInputValue(newValue);
        const numericValue = Number(sliderRef.current.value);
        onValueChange(numericValue)
        //Redo calculation from before for the slider range
        const range = max - min;
        const distance = newValue - min;
        const percentage = (distance / range) * 100;
        setSliderRange(percentage);
    }

}



useEffect(() => {
    handleSliderInput();
}, []);





    return (
        
            <div className = "range-slider">
                <div className = "slider-values">
                    <small>{min}</small>
                    <input
                     type= "number" 
                     value={inputValue}
                     onChange = {handleNumberInput}
                     min={min} max={max}
                     className="number-input" 
                     step = {step} />
                     <small>{max}</small>
                    
                </div>
         
            <div className="slider-container">
                <input 
                type="range"
                onChange={handleSliderInput}
                value = {inputValue} 
                className ="slider"
                min={min}
                max={max}
                ref={sliderRef}
                step={step}
                />


                <div className = "slider-thumb"
                style={{ left: `calc(${sliderRange}% - 0.5em)`}}
                ></div>
                <div className="progress"
                style={{ width: `${sliderRange}%`}}
                ></div>
              </div>

              
            
            </div>

    
    )

}

export default RangeSlider;