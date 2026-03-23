import React from 'react'

const Card = (props) => {

  let deleteHandler=()=>{
      let copy=[...props.allUsers] 
      copy.splice(props.idx,1)
      props.setallUsers(copy)

      localStorage.setItem('all-users',JSON.stringify(copy))
    }

  return (
      <div className="card w-1/5 h-90 bg-black text-white rounded-2xl p-4 flex flex-col items-center justify-between text-center">

      <img className='size-25 rounded-full object-cover object-center' 
      src={props.image} alt="" />
      <h1 className='text-2xl font-bold '>{props.name}</h1>
      <h3 className='text-xl font-semibold'>{props.role}</h3>
      <p className='text-md font-semibold opacity-55 italic'>{props.bio}</p>
      <button className='p-4 bg-red-600 text-white font-bold text-md rounded-2xl active:scale-[0.95]'
      onClick={deleteHandler}>Remove</button>

      </div>
  )
}

export default Card