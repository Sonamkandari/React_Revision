import React from 'react';
// import Todo Item
import Todo from './Components/Todo'
// lets create a component 
// React.FC is an functional component and is an in build interface

// react prevents us from making errors
const App:React.FC=()=>{
   // return <h1>Hello from App</h1>;
   return(
    <div>
        {/* mounting this Todo component in the app  */}
        <Todo/>
        <Todo/>
        <Todo/>
        <Todo/>

    </div>
   )
}
export default App;


