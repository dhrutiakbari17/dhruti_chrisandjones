import React from 'react'
import './App.css'
import Navbar from './Navbar'
import h1 from './assets/12.png'
function About() {
  return (
    <div><br /><br /><br /><br /><br /><br /><br />
      <div className="about">
        <div className="con">
          <h1>About </h1>
          <div className="l"></div>
          <p>Christy Anne Jones is an author, illustrator and content creator from Adelaide, Australia / Kaurna Land.</p>
          <p>Her debut novel is Theodora’s Tea Shop, an atmospheric, 1920s-inspired adult fantasy about magic, friendship and, of course, tea. It features twists and turns, found families, monstrous women,  <br />many heartfelt and cosy moments, and a creepy daemon who owns a department store. </p>
          <p>In 2022, she released her first book, A Year in Tōkyō: An Illustrated Guide and Memoir, which follows her time as an English teacher and travel writer living in Japan.</p>
          <p>Her other writing work has been published in Japan Today, SavvyTokyo, GaijinPot and Voiceworks. </p>
          <p>One rainy day when she was in high school, Christy filmed a time-lapse painting video titled ‘The Lonely Houses’ and posted it to YouTube. Her self-titled channel now has over a quarter of a million subscribers <br /> and over 16 million views. She posts book reviews, video essays and cinematic vlogs about being a writer and creative. </p>
          <p>She is represented by Bailey Tamayo at Sanford J. Greenburger Associates. </p>
        </div>
      

      <div className="i">
        <img src={h1} alt="" />
      </div>
      </div>

    </div>
  )
}

export default About
