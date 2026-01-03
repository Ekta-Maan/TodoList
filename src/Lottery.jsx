import { useState } from "react"
import "./Lottery.css"
import { getTicket ,sum} from "./helper"
export default function Lottery(){
    let[ticket,setTicket] = useState(getTicket(3))
    let isWinning = sum(ticket) === 15;
    let buyTicket =() => {
        setTicket(getTicket(3))

    }
    return(
        <div><h1>Lottery Game</h1>
        <div className="ticket">
            <span>{ticket[0]}</span><span>{ticket[1]}</span><span>{ticket[2]}</span></div>
            <br />
            <button onClick={buyTicket}>Buy new Ticket</button>
            <h3>{isWinning && "Congratulations,you won!"}</h3></div>
    )
}