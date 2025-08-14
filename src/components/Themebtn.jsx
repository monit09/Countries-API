import React, { useContext, useEffect } from 'react'
import ThemeContext from './ThemeContext';
import './Themebtn.css'
 function Themebtn ()  {
   const {theme, setTheme, icon , setIcon} = useContext(ThemeContext);
 
     const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
    setIcon(icon === "moon" ? "sun" : "moon");
  };

  return (
    <button onClick={toggleTheme} ><b>CHANGE THEME</b> &nbsp;  
      {icon === "moon" ? (
        <i className="fa-solid fa-moon"></i>
      ) : (
        <i className="fa-solid fa-sun"></i>
      )}
    </button>
  );
   }
  export default Themebtn;