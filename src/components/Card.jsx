import React from 'react'

const Card = (props) => {
  return (
    <div>
           <a href={props.elem.url} target='_blank' >
 <h3 className='text-lg font-bold'>{props.elem.author}</h3>
      <div className='h-40 w-44 overflow-hidden bg-white rounded-2xl shadow-lg shadow-white/10 '>
        
      <img className='h-full w-full object-cover' src={props.elem.download_url} alt="" />
      
      
    </div>

     </a>
    </div>
  )
}

export default Card