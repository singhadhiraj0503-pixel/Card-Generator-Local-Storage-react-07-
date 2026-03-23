import React, { useState } from 'react'
import Card from './Card'

const Form = () => {

  const [image, setimage] = useState('')
  const [name, setname] = useState('')
  const [role, setrole] = useState('')
  const [bio, setbio] = useState('')

  let localData=JSON.parse(localStorage.getItem('all-users')) || []

  const [allUsers, setallUsers] = useState(localData)

  let eventHandler=(e)=>{
    e.preventDefault()

    let newUser=[...allUsers]
    newUser.push({image,name,role,bio})
    setallUsers(newUser)
    localStorage.setItem('all-users',JSON.stringify(newUser))

    console.log(newUser);
    
    setimage('')
    setname('')
    setrole('')
    setbio('')
  }

  return (
    <div className="form size-full p-4">
      <form action=""
      className='w-full flex flex-wrap items-center justify-center gap-5'
      onSubmit={eventHandler}>

        <input type="text" 
        name="" 
        id=""
        value={image}
        onChange={(e)=>{
          setimage(e.target.value)
        }}
        placeholder='Enter image link...'
        className='w-[48%] border-2 border-white bg-black text-white p-4 rounded-2xl' />

        <input type="text" 
        name="" 
        id=""
        value={name}
        onChange={(e)=>{
          setname(e.target.value)
        }}
        placeholder='Enter name...'
        className='w-[48%] border-2 border-white bg-black text-white p-4 rounded-2xl' />

        <input type="text" 
        name="" 
        id=""
        value={role}
        onChange={(e)=>{
          setrole(e.target.value)
        }}
        placeholder='Enter role...' 
        className='w-[48%] border-2 border-white bg-black text-white p-4 rounded-2xl'/>

        <input type="text" 
        name="" 
        id=""
        value={bio}
        onChange={(e)=>{
          setbio(e.target.value)
        }}
        placeholder='Enter bio...' 
        className='w-[48%] border-2 border-white bg-black text-white p-4 rounded-2xl'/>

        <button className='w-1/4 bg-blue-500 p-4 rounded-2xl text-white font-bold text-xl active:scale-[0.95]'>Submit</button>
      </form>

      <div className="cards w-full mb-10 p-4 flex items-center justify-center gap-15 flex-wrap">
        {allUsers.map(function(elem,idx){
          return <Card key={idx} image={elem.image} name={elem.name} role={elem.role} bio={elem.bio} allUsers={allUsers} setallUsers={setallUsers} idx={idx}/>
        })}
      </div>
    </div>
  )
}

export default Form