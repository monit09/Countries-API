import React, { useState } from 'react'

const SearchBar = ({setQuery}) => {
  return (
  <div className="search-container" style={{marginLeft:'110px'}} >
          <i className="fa-solid fa-magnifying-glass"></i>&nbsp;&nbsp;
          <input 
          type="text" 
          placeholder="Search for a country..."
           onChange={(e)=>setQuery(e.target.value.toLowerCase())}
          style={{borderRadius: '10px', borderColor:'grey', width:'200px', height:'40px', paddingLeft:'20px', boxShadow:'0 2px 4px 0px rgba(0, 0, 0, 0.1)', fontFamily:' Nunito, sans-serif'}}/>
        </div>
  )
}
export default SearchBar;