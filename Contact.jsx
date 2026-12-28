import React from 'react'
import Navbar from './Navbar'
import './App.css'
function Contact() {
  return (
    <div><br /><br /><br />

    <div className="con1">
      <div className="left">
        <h1>Contact</h1>
        <p>Hello there! Thank you so much for wanting to contact me :-) </p>
        <p>Please have a read of my Frequently Asked Questions before  <br />sending through an email. </p>
        <p>Take care, </p>
        <p>Christy  </p>
      </div>
      <div className="right">
        <h3>Name</h3>
        <div className="name">
          <div>
            <label htmlFor="">First Name (Required) </label>
            <input type="text" />
          </div>
          <div>
            <label htmlFor="">Last Name (Required)</label>
            <input type="text" />
          </div>
        </div>

        <label htmlFor="">Email (Required)</label>
        <input type="email" className='email' />

        <label htmlFor="">Meassage (Required)</label>
        <textarea name="" id=""></textarea>
        <button>Send</button>
      </div>
    </div>
    </div>
  )
}

export default Contact
