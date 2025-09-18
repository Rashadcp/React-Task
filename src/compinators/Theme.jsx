
import { useState } from "react";


function Theme(){

    

const [dark,setDark]=useState(false);
return <div  style={{backgroundColor:dark?'black':'white',
    color:dark?"white":"black",
    height:"100vh"
    ,
}}>
    
    <h1 >{dark?"its dark":"its light"}</h1>

    <button onClick={()=>{setDark(!dark)}}>switch to {dark?"white":"dark"}</button>



</div>

}


export default Theme