import { useState, useEffect} from 'react';
import './App.css'
import Header from './components/Header'
import ThemeContext from './components/ThemeContext';
import { Outlet } from 'react-router-dom'
 const App = () => { 
  const moon = <i className="fa-solid fa-moon"></i>;
  const sun = <i className="fa-solid fa-sun"></i>
 const [theme, setTheme] = useState("light");
    const [icon , setIcon] = useState("moon");
  useEffect(()=>{
    document.body.className = theme;
    localStorage.setItem("theme", theme);
    localStorage.setItem("icon", icon);
  })
  return (
 <ThemeContext.Provider value={{ theme, setTheme, icon, setIcon }}>
  <Header/>
  <Outlet />
</ThemeContext.Provider>
)
}
export default App;