import React from "react";
import Theodora from "./Theodora";
import Teashop from "./Teashop";
import Shop from "./Shop";
import './App.css'
import { BrowserRouter as Router,Link,Route,Routes } from "react-router-dom";
import Writing from "./Writing";
import About from "./About";
import Contact from "./Contact";
import './App1.css'



function Navbar(){
  return(
    <div>
    

      <Router>
      
    <div className="h1">
      <Link to='/navbar' style={{fontSize:24, textDecoration:"none", marginRight:800 ,letterSpacing:3}}> Christy Anne Jones</Link>
     <Link to='./theodora' style={{color:'black',textDecoration:"none"}}>Theodora's Tea Shop</Link>
      <Link to='./shop' style={{color:'black' ,textDecoration:"none"}}>Shop</Link>
      <Link to='./writing' style={{color:'black',textDecoration:"none"}}>Writing  </Link>
       <Link to='./about' style={{color:'black', textDecoration:"none"}}>About  </Link>
       <Link to='./contact' style={{color:'black',textDecoration:"none"}}>Contact</Link>
    </div>
     
             
                     <Routes>
            <Route path='/navbar' element={<Teashop/>}/>
            <Route path="/" element={<Teashop/>}/>
          <Route path="/theodora" element={<Theodora/>}/>
          <Route path="/shop" element={<Shop/>}/>
          <Route path="/writing" element={<Writing/>}/>
          <Route path="/about" element={<About/>}/>
          <Route path="/contact" element={<Contact/>}/>
          
          
        </Routes>

     
    
         </Router>


         

    </div>
    
  )
}
export default Navbar;
