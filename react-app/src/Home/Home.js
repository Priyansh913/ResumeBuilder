import React, { useState } from 'react'
import { WithNavigation } from '../utils/WithNavigation'
import "./Home.css"
import Hero from '../Hero/Hero'
import Logo from "./Images/Logo.png"

function Home(props) {
  const hasResume = localStorage.getItem("resumeData")

  const token = localStorage.getItem("token")
  const isLoggedIn = !!token

  return (
    <div className="home-container">
      <div className="navbar">
        <ul>
          {/* <li className='logo-item'><img src={Logo} className='logo'/></li> */}
          <li>Home</li>
          <li>Templates</li>
          <li>Features</li>
          <li onClick={() => {
            if (hasResume) {
              const confirmEdit = window.confirm("You already filled details. Do you want to edit?")
              
              if (confirmEdit) {
                props.navigate("/getdetails")
              } 
              else {
                props.navigate("/resume")
              }
            } 
            else {
              props.navigate("/getdetails")
            }
          }}>
            Fill Details
          </li>
          <li>Examples</li>
          <li>About Us</li>
        </ul>

        <div className='btns'>
          {isLoggedIn ? (
            <button onClick={() => {
              localStorage.removeItem("token")
              props.navigate("/")
            }}>
              Log Out
            </button>
          ) : (
            <div>
              <button onClick={() => props.navigate("/")}>Log In</button>
              <button onClick={() => props.navigate("/register")}>Register</button>
            </div>
          )}
        </div>
      </div>

      <div style={{ position: "relative", left: "50px" }}>
        <Hero />

        <div className="hero-section">
          <div className="hero-text">
            <h1>Build Your Professional Resume in Minutes</h1>
            <p>
              Create modern, ATS-friendly resumes with multiple templates.
              Stand out and land your dream job faster.
            </p>
            <button onClick={() => props.navigate("/getdetails")}>
              Get Started
            </button>
          </div>

          <div className="hero-card">
            <h3>🚀 Quick Builder</h3>
            <p>Create resumes in less than 5 minutes</p>

            <h3>🎨 Multiple Templates</h3>
            <p>Choose from modern & professional layouts</p>

            <h3>📄 PDF Download</h3>
            <p>Export your resume instantly</p>
          </div>
        </div>

        <div className="features">
          <h2>Why Choose Our Builder?</h2>

          <div className="feature-grid">
            <div className="feature-card">
              <h3>Easy to Use</h3>
              <p>Simple UI for quick resume creation</p>
            </div>

            <div className="feature-card">
              <h3>Custom Templates</h3>
              <p>Switch between different resume designs</p>
            </div>

            <div className="feature-card">
              <h3>Secure Data</h3>
              <p>Your data is محفوظ and private</p>
            </div>
          </div>
        </div>
      </div>

      <div className="footer">
        <div className="footer-container">

          <div className="footer-left">
            <h2>ResumeBuilder</h2>
            <p>
              Create professional resumes in minutes with modern templates and easy tools.
            </p>
          </div>

          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li onClick={() => props.navigate("/")}>Home</li>
              <li>Templates</li>
              <li>Features</li>
              <li>About</li>
            </ul>
          </div>

          <div className="footer-contact">
            <h4>Contact</h4>
            <p>Email: support@resumebuilder.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>© 2026 ResumeBuilder. All rights reserved.</p>
        </div>
      </div>
    </div>
  )
}

export default WithNavigation(Home)