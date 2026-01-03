import { useState } from "react"
import { useFormik } from "formik"
const validate = (values) => {
    const errors = {} ;
    if(!values.username){
        errors.username = "username should be not null"
    }
    return errors;
    
}
export default function CommentsForm({addNewComment}){
    // let[formData,setFormData] = useState({
    //     username:"",
    //     remarks:"",
    //     rating:5,
    // })
    const formik = useFormik({
        initialValues:{
            username:'',
            remarks:'',
            rating:5,
        },validate,onSubmit:values => {
          alert(JSON.stringify(values,null,2))
        }
    })
    // let handleFormData = (event) => {
    //     setFormData((currData) => {
    //         return{
    //             ...currData,[event.target.name] : event.target.value,
    //         }
    //     })
    // }


    // let handleSubmit = (event) => {
    //     console.log(formData);
    //     addNewComment(formData)
    //     event.preventDefault();
    //     setFormData({
    //            username:"",
    //     remarks:"",
    //     rating:5,

    //     })
    

    return(
        <div><h4>Give a Comment</h4>
        <form action="" onSubmit={formik.handleSubmit}>
            <label htmlFor="username">Username</label>
            <input type="text" id="username" placeholder="username" value={formik.values.username} onChange={formik.handleChange} name="username"/>
            <br /><br />
            {formik.errors.username ? <div style={{color:"red"}}>{formik.errors.username}</div>:null}
            <label htmlFor="remarks">Remarks</label>
            <textarea name="remarks" id="remarks" onChange={formik.handleChange} value={formik.values.remarks} placeholder="add remarks"></textarea> <br /><br />
            <label htmlFor="rating">Rating</label>
            <input type="number" name="rating" id = "rating"placeholder="rating" min={1} max={5} value={formik.values.rating} onChange={formik.handleChange}/>
            <br /><br />
            <button type="submit">Add Comment</button>
      </form></div>
    )
}