import React, { useEffect } from 'react'
import { useState } from 'react';
import { useUser } from '@clerk/clerk-react';
import Slider from '../components/Slider';


const GetData = () => {
  //---------->>this is the code for clerk library<<-------------------------
// const {user,isLoaded,isSignedIn} = useUser()
// console.log(isLoaded)
// console.log(isSignedIn)
// console.log(user)
  const [ManageDBData, setManageDBData] = useState([]);
  async function getDBAPI (){
    let res = await fetch('https://dummyjson.com/products?skip=0&limit=0');
    let data = await res.json()
    console.log(data.products)
    setManageDBData(data.products)
  }
  useEffect(()=>{
  getDBAPI()
  },[])
 
let SmartPhone = ManageDBData.filter((data)=>data.category==="smartphones")
let Laptops = ManageDBData.filter((data)=>data.category==="laptops")
// console.log(SmartPhone)
// console.log(Laptops)


  return (
    
    <div>  
      <Slider data={SmartPhone} />
      <Slider data={Laptops} />

    { ManageDBData.map((val,i)=>{
    
      return( 
       <div className='grid gap-2'>
        <div className='bg-amber-500 p-5 text-center'>
          {/* key={val.id} */}
          <h1 >{val.title}</h1>
          <img src={val.thumbnail} alt="" />
        </div>
      </div>
      )
     })
   }
   </div>
  )
}

export default GetData
