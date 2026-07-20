import React from 'react';
import { useState,useEffect } from 'react'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [inputval,setInputval]=useState("")
  const [suggestions, setSuggestions]=useState([])
  const[issearching,setIssearching]=useState(false)
  

useEffect(()=>{
  
  const fetchData= async()=>{
    
    try{
      setLoading(true)
      const res=await fetch("https://jsonplaceholder.typicode.com/users");
      const data= await res.json()
      
      setUsers(data)
    }
    catch{
      setError("Failed")
    }
    finally{
      setLoading(false)
    }
  }
  
  fetchData()
 
},[])

 useEffect(()=>{
   setIssearching(true);
   if(!inputval){
     setSuggestions([])
     return
   } 
    
    
    const timer=setTimeout(()=> {
      const filteredsuggestion=users.filter((item)=>
      item.name.toLowerCase().includes(inputval.toLowerCase()))
  
    setSuggestions(filteredsuggestion)
    setIssearching(false)
      
      
    }, 300);
    
    return ()=>clearTimeout(timer)
    
  },[users,inputval])
  
  

  if (loading) return <p>Loading...</p>;

  if (error) return <p>{error}</p>;
  

  return (
    <>
      <div>
    <h1>Users lists</h1>  
    <input
      type="text"
      value={inputval}
      placeholder="Enter username"
      onChange={(e)=>setInputval(e.target.value)}
      />
      </div>
      {
        inputval && !issearching && suggestions.length===0 && <p>No users found</p> 
      }
   {
     inputval && suggestions.map((item)=>(
    <div key={item.id}>{item.name}</div>))
   
 }
 </>
 
  )
}

export default App



