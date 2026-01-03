import { useState } from "react"
import CommentsForm from "./CommentsForm"
export default function Comment(){
     let[comments,setComments] =  useState([{
    username:"@em",
    remarks:"Amazing movie saiyarra must watch",
    rating:5,
  }])
  let addNewComment = (comment) => {
    setComments((currComments) => [...currComments,comment])
    console.log("new cooments added")
  }
    return(
        <>
        <div><h3>All Comments</h3>
        {comments.map((comment,idx) =>(
 <div className="comment" key={idx}>
              <span>{comment.remarks}</span>
              &nbsp;
          
            <span> (rating = {comment.rating})</span>
                &nbsp;
            
              <span>{comment.username}</span>
              

          

          </div>
        ))}
       </div>
          <hr />
          <CommentsForm addNewComment={addNewComment}/>
          </>
    )
}