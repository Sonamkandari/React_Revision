import React from "react";
import "./style.css";
import { title } from "process";

//creating an interface
interface TodoItemProps{
    title:string;
}
//  we will tell this
const TodoItem:React.FC<TodoItemProps>=(props)=>{
    return(
        // here we requires a dynamic variable
        <li>{props.title}</li>
    )
};

export default TodoItem;
