import React from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "./Theme2.css"
import { useNavigate } from 'react-router-dom'

export default function Theme2({data}) {
  console.log(data)

  if (!data) {
    return <div>Loading...</div>;
  }

  return (
        <div className='theme2'>
            <div id='container-res'>
          <div className='df-data'>
    
            <h1 className='h1'>{data?.personal?.fullname?.toUpperCase()}</h1>
    
            <p className='res-p'>
              {data?.personal?.title?.toUpperCase()}
            </p>
    
            <div className='contact-info'>
              <div>
                <FaPhoneAlt />
                <span>{data?.personal?.phone}</span>
              </div>
    
              <div>
                <FaLocationDot />
                <span>{data?.personal?.address}</span>
              </div>
    
              <div>
                <MdEmail />
                <span>{data.email}</span>
              </div>
            </div>
    
            <div className='res-summary'>
              <h2 className="res-h2">ABOUT ME:</h2>
              <p className='res-psummary'>{data?.summary}</p>
            </div>
    
            <div className='res-education'>
              <h2 className='res-h2'>EDUCATION:</h2>
    
              {
                data?.education?.map((edu, index) => (
                  <div key={index} className='edu-grid'>
                    <div><b>{edu.start_yr} - {edu.end_yr}</b></div>
                    <div><b>{edu.degree}</b></div>
                    <div>{edu.college}</div>
                    <div><b>Average Score:</b> {edu.grade}</div>
                  </div>
                ))
              }
            </div>
    
            <div className='res-experience'>
              <h2 className='res-h2'>EXPERIENCE:</h2>
    
              {
                data?.experience?.map((exp, index) => (
                  <div key={index} className='edu-grid'>
                    <div><b>{exp.duration}</b></div>
                    <div><b>{exp.role}</b></div>
                    <div>{exp.company}</div>
                    <div>{exp.description}</div>
                  </div>
                ))
              }
            </div>
    
            <div className='res-projects'>
              <h2 className='res-h2'>PROJECTS:</h2>
    
              {
                data?.projects?.map((proj, index) => (
                  <div key={index} className='edu-grid'>
                    <div><b>{proj.title}</b></div>
                    <div>{proj.description}</div>
                    <div><b>Tech:</b> {proj.techStack}</div>
                    <div>
                      <a href={proj.link} target="_blank" rel="noreferrer">
                        {proj.link}
                      </a>
                    </div>
                  </div>
                ))
              }
            </div>
    
            <div className='res-skills'>
              <h2 className='res-h2'>SKILLS:</h2>
              <p>{data?.skills?.join(", ")}</p>
            </div>
    
            <div className='res-achievements'>
              <h2 className='res-h2'>ACHIEVEMENTS:</h2>
              <ul>
                {
                  data?.achievements?.map((ach, index) => (
                    <li key={index}>{ach}</li>
                  ))
                }
              </ul>
            </div>
    
            <div className='res-languages'>
              <h2 className='res-h2'>LANGUAGES:</h2>
              <div className='lang-div'>
                {
                  data?.languages?.map ( (lang, idx) => (
                    <li key={idx}>{lang}</li>
                  ))
                }
              </div>
            </div>
    
            <div className='res-hobbies'>
              <h2 className='res-h2'>HOBBIES:</h2>
              <div className='lang-div'>
                {
                  data?.hobbies?.map ((hobby, index) => (
                    <li key={index}>{hobby}</li>
                  ))
                }
              </div>
            </div>
    
          </div>
        </div>
        </div>
  )
}
