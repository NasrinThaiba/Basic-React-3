import { useState } from "react";

function Person1() {
    const [name, setName] = useState("");

    
    return (
        <>
        <input
         type = "text" 
         value = {name}
         onChange = {(event) => setName(event.target.value)}
         />

        <p>Controlled Input Value: {name}</p>

         <input type = "text" placeholder="Uncontrolled name"/>
         </>
    )
}

export {Person1}