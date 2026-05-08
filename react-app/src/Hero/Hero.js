import React from 'react'
import HeroImg from "./Images/Example3.png"
import { WithNavigation } from '../utils/WithNavigation'
import "./Hero.css"

function Hero(props) {
    
  const createResume = () => {
    props.navigate("/resume")  
  } 

  return (
    <div className='hero'>
        <div style={{display: "flex", flexDirection: "column"}}>
            <h1 className='hero-title'>Your next job starts with a 
                <span style={{color:"purple"}}><i> great resume</i></span>
            </h1>
            <p id="para">Build, customize, and download your resume in minutes.
                Choose from modern templates designed to impress recruiters.
                Easily edit sections, add experience, and highlight your skills.
                Create a job-ready resume without any hassle.
            </p>

            <div>
                <button onClick={createResume}>Build my Resume free</button>
            </div>
        </div>
        <div className='hero-img'>
            <img src={HeroImg} alt="Resume preview" />
        </div>
    </div>
  )
}

export default WithNavigation(Hero)