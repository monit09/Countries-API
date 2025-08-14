import React from 'react'
import './CountDetailShimmer.css'

const CountDetailShimmer=()=> {
  return (
    <div className="countryDetailss">
    <span className="back-button" >
      <button className='navigatee'></button>
    </span>
     <div className="country-detailss">
       <img  />
          <div className="details-text-containerr">
            <h1></h1>
            <div className="detailss-text">
              <p><b></b><span className="native-name"></span></p>
              <p><b></b><span className="population"></span></p>
              <p><b></b><span className="region"></span></p>
              <p><b></b><span className="sub-region"></span></p>
              <p><b></b><span className="capital"></span></p>
              <p>
                <b></b><span className="top-level-domain"></span>
              </p>
              <p><b></b><span className="currencies"></span></p>
              <p><b></b><span className="languages"></span></p>
            </div>
          </div>
     </div>
    </div>
  )
}
export default CountDetailShimmer