import React, { useEffect, useState, useContext } from 'react'
import  './CountryDetail.css';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CountDetailShimmer from './CountDetailShimmer';
import ThemeContext from './ThemeContext';
 const CountryDetail = () => {
     const navigate = useNavigate();
    const params = useParams();
    const location = useLocation()
    console.log(location.state);
    const countryName = params.country;
    const [notFound, setnotFound]= useState(false);
    const [countryData, setcountryData] = useState(null);
       
   useEffect(()=>{
     fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`)
        .then((res)=>res.json())
        .then(([data])=>{
        setcountryData(null);
        setcountryData( 
           {name: data.name.common,
            nativeName: Object.values(data.name.nativeName)[0].common,
            population: data.population,
          region: data.region,
          subregion: data.subregion,
          capital: data.capital,
          flag: data.flags.svg,
          tld: data.tld,
          languages: Object.values(data.languages).join(', '),
          currency: Object.values(data.currencies)[0].name,
           }
          );
      }).catch((err)=>{
      setnotFound(true);
      })
    },[countryName]);
    
    if(notFound==true){
      return <div>No country found</div>
    }
if(countryData==null){
  <span className="back-button" >
         <button className='navigate' onClick={()=>{
          navigate(-1);
         }}> <i className="fa-solid fa-arrow-left"></i>&nbsp; Back</button>
        </span>
  return <CountDetailShimmer/>
}
return(
    <main>
    <div className="country-details-container">
        <span className="back-button" >
         <button className='navigate' onClick={()=>{
          navigate(-1);
         }}> <i className="fa-solid fa-arrow-left"></i>&nbsp; Back</button>
        </span>
        <div className="country-details">
          <img src={countryData.flag} alt={`${countryData.name} flag` } />
          <div className="details-text-container">
            <h1>{countryData.name}</h1>
            <div className="details-text">
              <p><b>Native Name: </b><span className="native-name">{countryData.nativeName}</span></p>
              <p><b>Population: </b><span className="population">{countryData.population}</span></p>
              <p><b>Region: </b><span className="region">{countryData.region}</span></p>
              <p><b>Sub Region: </b><span className="sub-region">{countryData.subregion}</span></p>
              <p><b>Capital: </b><span className="capital">{countryData.capital}</span></p>
              <p>
                <b>Top Level Domain: </b><span className="top-level-domain">{countryData.tld}</span>
              </p>
              <p><b>Currencies: </b><span className="currencies">{countryData.currency}</span></p>
              <p><b>Languages: </b><span className="languages">{countryData.languages}</span></p>
            </div>
          </div>
        </div>
      </div>
  </main>)
}
export default CountryDetail