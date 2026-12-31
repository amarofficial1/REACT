import { useState } from "react"
function IncrementButton({startNumber , incrementNumber=1}){
    const [count, setCount] =useState(startNumber)
    const [heading,setHeading]=useState("Hello World!")
    function handleClick()
    {
        setCount((prev)=>prev + incrementNumber)
        setHeading('New Heading')
    }
    return(
    <button onClick={handleClick}>
        {/* Start at {startNumber},add{incrementNumber} */}
       
        {heading} Count is {count}
    </button>
)
}
export default IncrementButton