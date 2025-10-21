import React from 'react';
import TodoItem from './TodoItem';
import "./style.css";
const Todo: React.FC=()=>{
    return(
        <div className='todo-container'>
            <ol>
              <TodoItem title='Eat'/>
              <TodoItem title='Sleep'/>
              <TodoItem title='Study'/>
              <TodoItem title='Dance'/>
            </ol>
        </div>
    )
}
export default Todo;