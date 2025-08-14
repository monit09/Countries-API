import React, { useState } from 'react'
import CountriesData from '../countriesData.js';
import CountryCard from './CountryCard.jsx';
 const CountriesList = ({query}) => {
 const Array = CountriesData.filter((country)=>country.name.common.toLowerCase().includes(query) || country.region.toLowerCase().includes(query))
 .map((country)=>{
         return <CountryCard key={country.name.common}
          name={country.name.common}
           region={country.region}
            population={country.population.toLocaleString('en-IN')} 
            flag={country.flags.svg} 
            capital={country.capital}
            data = {country}
            />
     });
  return (
   <div className="countries-container" style={{display:'flex'}}>
   {Array}
   </div>
  )
}
export default CountriesList