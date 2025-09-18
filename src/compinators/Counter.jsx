import { useState } from "react";

function Counter(){
  const [count,setCount]=useState(0)  

 const prev=()=>{setCount(count=>count+1)
    setCount(c=>  c+1)
    setCount(c=>  c+1)
 }
  return <div>

    <h1>this is count={count}</h1>

    <button onClick={prev}>click</button>



  </div>


}

export default Counter