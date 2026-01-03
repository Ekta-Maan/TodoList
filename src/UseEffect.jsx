import { useEffect, useState } from "react"

export default function UseEffect(){
    let[countx,setCountx] = useState(0);
       let[county,setCounty] = useState(0);
    useEffect(function sideEffect(){
        console.log("This is a sideeffect")
    },[])
    let incCounterx = () => {
        setCountx((currCount) => currCount+1)
    }
     let incCountery = () => {
        setCounty((currCount) => currCount+1)
    }

    return(
        <div><h3>Count X = {countx} </h3>
        <button onClick={incCounterx}>+1</button>
          <h3>Count  Y= {county} </h3>
        <button onClick={incCountery}>+1</button></div>
    )
}