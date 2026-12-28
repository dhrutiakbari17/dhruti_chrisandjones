import React from 'react'
import './App.css'
import './Navbar'
import teashop1 from './assets/2.png'
import teashop2 from './assets/3.png'
import teashop3 from './assets/4.png'
import teashop4 from './assets/6.png'
import teashop5 from './assets/5.png'
import teashop6 from './assets/7.png'
import teashop7 from './assets/8.png'
import teashop8 from './assets/download.png'
import teashop9 from './assets/images.png'

function Teashop() {
  return (
    <div>


   

<div className="main1">
  <div className="img1">
    <img src={teashop1} alt="" />
  </div>
  <div className="txt2">
    <h1>THEDORA'S TEA SHOP</h1>
    <p style={{fontStyle:'italic'}}>Theodora’s Tea Shop is an atmospheric 1920s-inspired fantasy novel about magic, friendship and, of course, tea. It features twists and turns, found families, monstrous women, many heartfelt and cosy moments, and a creepy daemon who owns a department store. If you love Howl’s Moving Castle, you will adore this book.
    </p>
    <br />
    <p style={{display:'flex',marginLeft:-420,fontSize:40,fontStyle:'italic'}} >OUT NOW</p>
    <button style={{display:'flex',marginLeft:-350,fontSize:19,fontStyle:'italic',}}>LEARN MORE</button>
  </div>
</div>
<br /><br /><br /><br /><br /><br /><br />
<div className="main2">
  <div className="txt3">
    <p>Watch my journey to publication</p>
  </div>
  <div className="img4">
    <img src={teashop4} alt="" />
  </div>
</div>
<br /><br /><br />

<div className="main3">
  <div className="txt4">
    <p>For behind-the-scenes, updates on projects and bonus  </p><br />
    <p style={{display:'flex',justifyContent:'center',marginTop:-50}}>content, check out my Patreon ♡</p>
  </div>
</div>
<br /><br /><br />
<div className="main4">
  <div className="img2">
    <img src={teashop2} alt="" />
    
  </div>
  <div className="img3">
    <img src={teashop3} alt="" />
  </div>
</div>

   <div className="btn">
     <button>MERCH</button>
   </div>
<br /><br /><br /><br /><br /><br /><br /><br />

<div className="main5">
  <div className="img5">
    <img src={teashop5} alt="" />
  </div>
  <div className="txt5">
    <h1>A Year in Tokyo </h1>
    <p>An Illustrated Guide and Memoir</p>
    <br /><br />
    <button>SHOP NOW</button>
  </div>
</div>

<div className="main6">
  <p>Follow ☁️</p>

</div>
<div className="main7">
  <div className="img6">
    <img src={teashop6} alt="" />
    <img src={teashop7} alt="" />
    <img src={teashop4} alt="" />
  </div>
</div>

<div className="main8">
  <img src={teashop9} alt="" />
  
  <img src={teashop8} alt="" />
</div>
    </div>
  )
}

export default Teashop
