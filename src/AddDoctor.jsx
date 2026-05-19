import React, { useState } from 'react'

export default function AddDoctor() {
    const [name,setName]=useState("")
    const [age,setAge]=useState("")
    const [salary,setSalary]=useState("")
    const [gender,setGender]=useState("")
    const [specialization,setSpecialization]=useState("")

    function handleSubmit(e){
        e.preventDefault()
        const newDoctor={
        name,               //if both key & value is same like "name:name" then we can write only 1 time
        age,
        salary,
        gender,
        specialization
        }
        axios.post("https://doc-back.onrender.com/doctors",newDoctor)
        .then(()=>{
            alert("Posted Successfully")
            setName("")
            setAge("")
            setSalary("")
            setGender("")
            setSpecialization("")
        })
    }
  return (
    <div>
         Register here
         <form action="">
            <input 
            type="text"
            placeholder='Enter Doctor Name' 
            value={name}
            onChange={(e)=>setName(e.target.value)}
            required/>
<br /><br />

        <input 
        type="text" 
        placeholder='Enter Doctor Salary' 
        value={salary}
        onChange={(e)=>setSalary(e.target.value)}
        required/>
<br /><br />

        <input 
        type="text" 
        placeholder='Enter Doctor Age'
        value={age}
        onChange={(e)=>setAge(e.target.value)}
        required/>
<br /><br />

        <select name="" id="">
            <option value="">Enter Gender</option>
            <option value="">Male</option>
            <option value="">Female</option>
        </select>
<br /><br />
        <input 
        type="text" 
        placeholder='Enter Doctor Specialization'/>
<br /><br />
        <button>Add Doctor</button>
    
    </form>
    </div>
  )
}