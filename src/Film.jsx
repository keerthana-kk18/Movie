import React, { useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom';
import { FaSearch } from "react-icons/fa";

const Film = () => {
    const[data,setdata]=useState();
    const[films,setfilms]=useState('');

    const handlechange=(event)=>{
        setfilms(event.target.value);
    }

    const handlesubmit=async (event)=>{
        event.preventDefault();
        let response=await axios.get(`https://www.omdbapi.com/?s=${films}&apikey=a5ef1268`);
        setdata(response.data);
    }
  return (
    <>
    <div className='bg-black w-ful h-screen bg-cover bg-center overflow-y-auto p-6'>
      <div className='flex justify-center'>
    <div className='flex items-start mt-20 gap-x-5 mb-28 '>
      <div className='relative'>
       <FaSearch className="absolute  top-3 left-3 text-white pointer-events-none" />
       <input type="text" placeholder="Search a movie" onChange={handlechange}
    className="bg-transparent  text-white leading-relaxed text-lg placeholder-gray-500 italic font-serif border  border-white focus:outline-none focus:ring-2 focus:ring-black h-[40px] pl-10 pr-3 rounded-md w-[350px]"/>
    </div>
  <button onClick={handlesubmit} className="bg-gray-700 text-white px-6 h-[40px]  rounded-full text-sm hover:bg-gray-800 transition focus:outline-none focus:ring-2 focus:ring-white">
  Search
  </button>
    </div>
    </div>
     
     {data?.Search?.length > 0 && (
            <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-16'>
                {data.Search.map((data, index) => (
                <div key={index} className='flex flex-col items-center'>
                  {/* <div> */}
                    {/* <h2>{data.Title}</h2> */}
                    {/* <h2>{data.Year}</h2>
                    <h2>{data.Type}</h2> */}
                    {/* </div> */}
                    <Link to={`/detail/${data.imdbID}`}><img src={data.Poster} alt='' className='w-[300px] h-[300px] rounded-lg object-cover transition-transform duration-300 ease-in-out hover:scale-110'/></Link>
                </div>
                ))}
            </div>
            
        )}
        </div>
    </>



  
  )
}

export default Film