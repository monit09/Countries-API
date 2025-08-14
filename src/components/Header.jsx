import React, { useContext } from 'react'

import Themebtn from './Themebtn';
 const Header = () => {

  return (
    <header className="header-container" >
      <div className="header-content">
        <h2 className="title">Where in the world?</h2>
      <Themebtn/>
      </div>
    </header>
  )
}
export default Header;