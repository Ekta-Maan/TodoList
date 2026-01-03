import { useState } from "react"

export default function Form(){
let [formData,setFormData]= useState({
    fullName:"",
    userName:"",
})
    // let handleNameChange = (event) => {
    //     setFullName(event.target.value)
    // }
    //  let handleUserName= (event) => {
    //     setUserName(event.target.value)
    // }
     let handleSubmit = (event) => {
    event.preventDefaut();
    setFormData({
          fullName:"",
    userName:"",
    })
 }
    let handleInputChange = (event) => {
  let fieldName = event.target.name;
 let newValue = event.target.value;
 setFormData((currData) => {
    currData[fieldName] = newValue;
    return{...currData}
 })

    }
    return(
       
        <form onSubmit = {handleSubmit} action="">

             <label htmlFor="fullname"></label><input type="text" name="fullName" id="fullname" placeholder="enter your full name" value={formData.fullName} onChange={handleInputChange} />
             <br /><br /><br />
              <label htmlFor="username"></label><input type="text" name="userName" id="username" placeholder="enter your user name" value={formData.userName}  onChange={handleInputChange} />
        <button>Submit</button></form>
    )
}
    
