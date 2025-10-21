import React, { useState, useEffect } from "react";
import './style.css';
import { log } from "console";
const Counter: React.FC=(props)=>{
    const[counter,setCounter]=useState(0);
    // useEffect basically takes a callback function , so we can pass a call back function here and another argument use here is a dependency array
    useEffect(()=>{
        console.log('Counter Mounted');
        return function(){
            console.log("unmounted Counter");
            
        }
    },[])
    // creating a function to handle increment
    const handleIncrement=()=>{
        setCounter(counter+1);
    }

    useEffect(()=>{
        console.log("user updated count");
    },[counter]);

    // creating a function to handle decrement counter
    const handleDecrement=()=>{
        setCounter(counter-1);
    }

    return(
       <div className="counter-container">
        <h1>{counter}</h1>
            <button onClick={handleIncrement}style={{background:'lightgreen'}}>Inc</button>
            <button onClick={handleDecrement} style={{background:"red"}}>Dec</button>
       
       </div> 
    );
};
export default Counter;