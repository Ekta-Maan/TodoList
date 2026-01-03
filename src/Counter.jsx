import { useState } from "react";

function init(){
    console.log("init was initialized")
    return Math.random();
}
export default function Counter(){

let[count , setCount] =  useState(init());
console.log("component was rendered")


let inCount = () => {
   setCount((currCount) => {
 return currCount+1;
   });
    

}
   
    return (
        
        <div><h3>Count is {count}</h3>
        <button onClick={inCount}></button>
       </div>
    )

}