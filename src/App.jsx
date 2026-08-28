import { useState } from "react";

function Zain() {
   let [b, setName] = useState(10);
   
   return <div>


   <button onClick={()=>setName(b+1)}>+</button>
   <h1>{b}</h1>
   <button onClick={()=>{
    if (b>0) {
      setName(b-1)
      
    }
   }}>- </button>
</div>
};

export default Zain