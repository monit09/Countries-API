import '../App.css'
import SearchBar from './searchBar'
import Filter from './filter'
import CountriesList from './CountriesList'
import React, { useContext, useState } from 'react'
import ThemeContext from './ThemeContext';
export const Home = () => {
  const [query, setQuery] = useState('');
  const {theme, setTheme, content , setContent, color, setColor} = useContext(ThemeContext);
    return (
    <>
    <main style={{backgroundColor:theme, color: color}} >
    <div className='search-filter' style={{display:'flex', justifyContent:'space-between'}} >
      <SearchBar setQuery={setQuery} />
      <Filter setQuery ={setQuery} />
      </div>
    <CountriesList query={query} />
      </main>
    </>
  )
}
