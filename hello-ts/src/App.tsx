import React from 'react';
// import Todo Item
import Todo from './Components/Todo'
import Counter from './Components/Counter';
// lets create a component 
// React.FC is an functional component and is an in build interface


// react prevents us from making errors
const App:React.FC=()=>{
   // return <h1>Hello from App</h1>;
   return(
    // creating props like 
    <div >
        {/* mounting this Todo component in the app  */}
        <Todo/>
        <Todo/>
        <Todo/>
        <Todo/>
        <Counter/>
        <Counter/>
        <Counter/>
        <Counter/>
        <Counter/>
       
    </div>

       
   )
}
export default App;


