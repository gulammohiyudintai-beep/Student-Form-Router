import React, {  useEffect, useState } from 'react'
import { useNavigate, useParams,  } from 'react-router-dom'

export function Form() {
  const Navigation = useNavigate()
  const {id} = useParams()
 
  const [Formdata, Setformdata] = useState({
    Name: "",
    Email: "",
    Password: ""
  })
  useEffect(()=>{
          const User = JSON.parse(localStorage.getItem("user")) || []


           
        if (id !== undefined ) {
          User[id]
          Setformdata(
            User[id]
          )
          ;
        }
    },[id]);
  const handlechange = (e) => {
    Setformdata({ ...Formdata, [e.target.name]: e.target.value })
  }
  const handlesubmite = (e) => {
    e.preventDefault()
    

       let data = JSON.parse(localStorage.getItem("user")) || [];
       if (id !== undefined) {
        data[id] = Formdata
       }else{
        data.push(Formdata)
       }

 
    localStorage.setItem("user", JSON.stringify(data));

    Setformdata({
      Name: "",
      Email: "",
      Password: ""
    })


    Navigation("/Display")

  }



  return (
    <>
      <h2>Student Form</h2>
      <form className='form-container' onSubmit={handlesubmite}>
        <input type="text" placeholder='Enter Your Name' required name='Name' value={Formdata?.Name || ""} onChange={handlechange} />
        <input type="email" placeholder='Enter Your Email' name='Email' required value={Formdata?.Email || ""} onChange={handlechange} />
        <input type="password" placeholder='Enter Your Password' name='Password' required value={Formdata?.Password || ""} onChange={handlechange} />
        <button type='submit'>Submite</button>
      </form>

    </>
  )
}

export default Form
