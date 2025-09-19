import { useEffect, useState } from "react";

function Fetch() {

const [quote,setQuote]=useState([])
useEffect(()=>{
    fetch("https://dummyjson.com/quotes")
.then(res=>res.json())
.then(data=>setQuote(data.quotes.slice(0,10)))
.catch(error=>console.error("this is error:",error))
},[])

return (
    <div>
        <h1>this are 10 quotes</h1>
        <ul>
            {quote.map((e)=> <li key={e.id}>{e.quote}</li> )}
        </ul>
    </div>
)
}

export default Fetch;
