import { useState } from 'react'
import { useEffect } from 'react';
const Home = () => {
    const[show,setShow]=useState([]);
    const[search,setSearch]=useState("");
    useEffect(()=>{
        fetch("https://api.tvmaze.com/shows")
        .then((res)=>{
          return  res.json()
        })
        .then((data)=>{
            setShow((data))
        })
    })
const filteredShows=show.filter((shw)=>{
  return  shw.name.toLowerCase().includes(search.toLowerCase());
})
  return (
    <div className='A'>
        <h1>ShowSphere</h1>
       {filteredShows.map((item)=>{
       return (
        <div key={item.key}>
            <h3>{item.id}</h3>
            <h3>{item.name}</h3>
              <img src={item.image?.medium} alt={item.name} />
              <p>{item.rating?.average}</p>

              <input type="text" 
              placeholder='search shows'
              value={search}  
              onChange={(e) => setSearch(e.target.value)}
            />

        </div>
         )
       })}
    </div>
  )
}

export default Home