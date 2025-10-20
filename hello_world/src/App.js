// creating a component here
import MyButton from './Components/MyButton';
function App(){
  return(
   <div>
    <h1>My App Component</h1>
    {/* mount this button of the  */}
    <MyButton/>
   </div>

  );
 
}

// we need to export these components as we want to use them
export default App;
// we can mount  button component in this page

