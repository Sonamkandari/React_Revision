import React, { useState } from 'react';
// import Todo Item
import Todo from './Components/Todo'
import Counter from './Components/Counter';
import { stat } from 'fs';
// lets create a component 
// React.FC is an functional component and is an in build interface

// react prevents us from making errors
const App:React.FC=()=>{
    const [state,setState]=useState<boolean>(true)
   // return <h1>Hello from App</h1>;
   return(
    // creating props like 
    <div >
        {/* mounting this Todo component in the app  */}
        <Todo/>
        <button onClick={(e)=>setState(!state)}>Toggle</button>
         {state ? <Counter/>:""}
       
    </div>

       
   )
}
export default App;


