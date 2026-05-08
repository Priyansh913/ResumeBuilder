import React, { useState, useEffect } from 'react'
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import html2pdf from "html2pdf.js";
import "./DefaultResume.css"
import axios from 'axios';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

export default function DefaultResume() {
  const location = useLocation()
  const { id } = useParams()
  const navigate = useNavigate()

  const [resume, setResume] = useState(location.state || null)
  console.log(location.state)

  const handleDownload = () => {
    const element = document.getElementById("container-res");

    const opt = {
      margin:       0,
      filename:     `${resume.personal.fullname.replace(/\s+/g, "_")}_resume.pdf`,
      image:        { type: 'jpeg', quality: 1 },
      html2canvas:  { scale: 2 },
      jsPDF:        { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf()
    .set({
      ...opt,
      pagebreak: {
        mode: ['css', 'legacy']
      }
    })
    .from(element)
    .outputPdf('bloburl')
    .then((pdfUrl) => {
      window.open(pdfUrl);  
    });
  };

  useEffect(() => {
    if (!resume && id) {
      const token = localStorage.getItem("token")

      axios.get(`https://my-backend-resumebuilder.onrender.com/specific-usr-detail/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
        .then(res => setResume(res.data))
        .catch(err => console.log(err))      
    }
  }, [id, resume])
        console.log(resume)

  if (!resume) {
    return <div>Loading...</div>
  }

  return (
    <section style={{backgroundColor: "#eaeaea"}}>
    {/* Buttons OUTSIDE PDF */}
    <button onClick={() => navigate(-1)} className="go-back">Go Back</button>
    <button onClick={handleDownload} className="download-btn">
      Download PDF
    </button>  <br/><br/>

    <div id='container-res'>
      <div className='df-resume'>

        <h1 className='h1'>{resume?.personal?.fullname?.toUpperCase()}</h1>

        <p className='res-p'>
          {resume?.personal?.title?.toUpperCase()}
        </p>

        <div className='contact-info'>
          <div>
            <FaPhoneAlt />
            <span>{resume?.personal?.phone}</span>
          </div>

          <div>
            <FaLocationDot />
            <span>{resume?.personal?.address}</span>
          </div>

          <div>
            <MdEmail />
            <span>{resume.email}</span>
          </div>
        </div>

        <div className='res-summary'>
          <h2 className="res-h2">ABOUT ME:</h2>
          <p className='res-psummary'>{resume?.summary}</p>
        </div>

        <div className='res-education'>
          <h2 className='res-h2'>EDUCATION:</h2>

          {
            resume?.education?.map((edu, index) => (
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
            resume?.experience?.map((exp, index) => (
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
            resume?.projects?.map((proj, index) => (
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
          <p>{resume?.skills?.join(", ")}</p>
        </div>

        <div className='res-achievements'>
          <h2 className='res-h2'>ACHIEVEMENTS:</h2>
          <ul>
            {
              resume?.achievements?.map((ach, index) => (
                <li key={index}>{ach}</li>
              ))
            }
          </ul>
        </div>

        <div className='res-languages'>
          <h2 className='res-h2'>LANGUAGES:</h2>
          <div className='lang-div'>
            {
              resume?.languages?.map ( (lang, idx) => (
                <li key={idx}>{lang}</li>
              ))
            }
          </div>
        </div>

        <div className='res-hobbies'>
          <h2 className='res-h2'>HOBBIES:</h2>
          <div className='lang-div'>
            {
              resume?.hobbies?.map ((hobby, index) => (
                <li key={index}>{hobby}</li>
              ))
            }
          </div>
        </div>

      </div>


      {/* <button onClick={ () => navigate(-1)} className="go-back">Go Back</button>
      <button onClick={handleDownload} className="download-btn">
        Download PDF
      </button> */}
    </div>
    </section>
  )
}