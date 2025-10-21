import React, { useState } from "react";
import './style.css';
const Counter: React.FC=(props)=>{
    const[counter,setCounter]=useState(0);
    
    // creating a function to handle increment
    const handleIncrement=()=>{
        setCounter(counter+1);
    }

    // creating a function to handle decrement counter
    const handleDecrement=()=>{
        setCounter(counter-1);
    }

    return(
       <div className="counter-container">
        <h1>{counter}</h1>
            <button onClick={handleIncrement}style={{background:'lightgreen'}}>Inc</button>
            <button onClick={handleDecrement} style={{background:"lightgreen"}}>Dec</button>
       
       </div> 
    );
};
export default Counter;