import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'

const Poster = () => {
    const{id}=useParams()
    console.log(id);
    const[data,setdata]=useState({})

    useEffect(()=>{
        const fetchdata=async ()=>{
            let response=await axios.get(`https://www.omdbapi.com/?i=${id}&apikey=a5ef1268`);
            console.log(response);
            setdata(response.data);

        }
        fetchdata()
    },[id])
    console.log(data);
    
    
  return (
    <div className='bg-black w-full h-screen bg-cover bg-center overflow-y-auto p-6 flex justify-center items-center'>
      
    <div className='text-center'>
        
        <img src={data.Poster} alt="" className='w-[700px] h-[500px]'/><br></br>
        <h1>{data.website}</h1>
        <h1 className='font-bold text-5xl text-white font-serif'>{data.Title}</h1><br></br>
        <h1 className='font-bold text-xl text-white italic font-serif'>Writer: {data.Writer}</h1><br></br>
        <h1 className='font-bold text-xl text-white'>Released: {data.Released}</h1>
        
    </div>
    
    </div>
  )
}

export default Poster