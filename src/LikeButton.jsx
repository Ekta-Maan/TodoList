import { useState } from "react"

export default function LikeButton(){

let [like , setLike] =  useState(false);
let toggleLike = () => {
    if(!isLike) 
}
return(
<div><p onClick={toggleLike}>Like button</p></div>
)
}