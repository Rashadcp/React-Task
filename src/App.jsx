
import Theme from "./compinators/Theme"
import Fetch from "./compinators/Fetch"
import TodoApp from "./compinators/TodoApp"





function App(){
  return <div>
  
  
  <Fetch/>
  <TodoApp/>
  
<Theme data={accordionData} />
  
   
  </div>
}


export default App
