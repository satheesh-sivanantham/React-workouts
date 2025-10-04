import { useState } from "react"




const States = () => {
   const [count,setCount] = useState(0);
   const [ison, setIson] = useState(false);
   const [displayContent, setDisplayContent] = useState(false);
   const [dispalyPassword, setDisplayPassword] = useState(false);
 
//   function increment(){
//     setCount(count + 1);
//   }
const increment = () => {
     setCount(count + 1);
}
    function decrement(){
    setCount(count - 1);
  }

    function reset(){
    setCount(0);
  }

  const subscribe = () =>{
    setIson(!ison)
  }

  const dispalyText = () => {
    setDisplayContent(!displayContent);
  }

  const passwordRender = () => {
    setDisplayPassword(!dispalyPassword);
  }

return(
    <>
    <h1>Count: {count} </h1>
    <button className="btn btn-primary mx-2" onClick={increment}>Increment</button> 
    <button className="btn btn-primary mx-2"  onClick={decrement}>Decrement</button>
    <button className="btn btn-primary"  onClick={reset}>Reset</button>
    <br />
    <br />
    <button className="btn btn-warning" onClick={subscribe}>{ison ? "Subscribed":"Subscribe"}</button>
    <br />
    <br />
    <button className="btn btn-danger" onClick={dispalyText}>{displayContent ? "Hide Text": "Show Text"}</button>
    <br />
    <br />
    {displayContent && <p>Welcome to react hook concepts</p>}
    <br />
    <br />
    <input type={dispalyPassword ? "text" : "password"} />
    <button className="btn btn-success" onClick={passwordRender}>{dispalyPassword ? "Hide Password":"Show Password"}</button>
    </>
)

}

export default States