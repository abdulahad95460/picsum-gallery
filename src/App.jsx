import React, { useEffect, useState } from 'react'
import axios from 'axios'
import Card from './components/Card'
const App = () => {

const [userData, setuserData] = useState([])

const [index, setindex] = useState(1)

const getdata = async() =>{
const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=21`)
setuserData(response.data)

}

useEffect(function(){
  getdata()
},[index])

let printUserData = <h3 className='text-gray-300 text-xs absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-semibold'> Loading .... </h3>


if(userData.length>0){
  printUserData = userData.map(function(elem,idx){
    return <div key={elem.id}>
  <Card elem={elem} />
    </div>
  })
}


  return (
    <div className='bg-black h-screen overflow-auto p-4 text-white'>

{/* <h1 className='fixed bg-red-300 text-5xl'>{index}</h1> */}


  <div className=" flex flex-wrap gap-6 p-4">

{printUserData}
  </div>

  <div className="flex justify-center gap-6 items-center p-4 ">


    <button style={{opacity:index == 1 ? 0.5 : 1}} onClick={()=>{
     if(index>1){
            setindex(index-1)
      setuserData([])
     }
}}
     className='bg-amber-400 hover:bg-amber-300 text-black rounded-full px-6 py-2 text-sm font-bold cursor-pointer active:scale-90 duration-200'>
      Prev</button>

      <h4> page {index}</h4>

    <button onClick={()=>{
            setuserData([])

      setindex(index+1)
    }} 
    className='bg-amber-400 hover:bg-amber-300 text-black rounded-full px-6 py-2 text-sm font-bold cursor-pointer active:scale-90 duration-200'
    >Next</button>

  </div>

    </div>
  )
}

export default App