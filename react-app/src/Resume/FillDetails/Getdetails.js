import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import "./Getdetails.css"
import { MdCancel } from "react-icons/md";
import { WithNavigation } from '../../utils/WithNavigation';

function Getdetails(props) {
  const [resume, setResume] = useState({
    personal: {
      title: "", fullname: "", phone: "", dateOfBirth: "",
      address: "", nationality: "", gender: "", religion: ""
    },
    summary: "",
    education: [{ degree: "", college: "", year: "", grade: "" }],
    skills: [],
    projects: [{ title: "", description: "", techStack: "", link: "" }],
    experience: [{ company: "", role: "", duration: "", description: "" }],
    email: "",
    achievements: [],
    languages: [],
    hobbies: []
  })

  const [skillInput, setSkillInput] = useState("")

  const handlePersonalChange = (e) => {
    const { name, value } = e.target
    setResume({ ...resume, personal: { ...resume.personal, [name]: value } })
  }

  const handleEducationChange = (i, e) => {
    const { name, value } = e.target
    const updated = [...resume.education]
    updated[i][name] = value
    setResume({ ...resume, education: updated })
  }

  const addEducation = () => {
    setResume({ ...resume, education: [...resume.education, { degree: "", college: "", year: "", grade: "" }] })
  }

  const addSkill = () => {
    if (skillInput.trim() !== "") {
      setResume({
        ...resume,
        skills: [...resume.skills, skillInput]
      })
      setSkillInput("")
    }
  }

  const removeSkill = (index) => {
    const updated = resume.skills.filter((_, i) => i !== index)
    setResume({ ...resume, skills: updated })
  }

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const token = localStorage.getItem("token");

        const result = await axios.get(
          "https://my-backend-resumebuilder.onrender.com/usrdetails",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setResume((prev) => ({
          ...prev,
          personal: {
            ...prev.personal,
            fullname: result.data.fullname,
          },
        }));
      } catch (err) {
        console.log(err);
      }
    };

    fetchDetails();
  }, []);

  const submitData = (e) => {
    e.preventDefault()

    if (!resume.personal || !resume.summary || !resume.education) {
      alert("Please fill all the fields.")
      return
    }

    const token = localStorage.getItem("token")

    axios.post('https://my-backend-resumebuilder.onrender.com/save-user-details', resume, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
    .then ((res) => {
      alert(res.data)
    })
    .catch ((err) => {
      return console.log(err)
    })

    console.log(resume)

    props.navigate(`/resume`)
  }

  return (
    <div className='getdetails-div'>
      <h1 className='getdetails-h1'>Create Resume</h1>
      <form className='getdetail-form' onSubmit={submitData}>
        <div className='input-divs'>
          <h2>Title</h2>
          <input name="title" placeholder="Title" value={resume.personal.title} onChange={handlePersonalChange} />
        </div>
        
        <h2>Personal Information </h2>
        <div className='input-div-grid'>
          <input name="fullname" placeholder="Full Name" value={resume.personal.fullname} onChange={handlePersonalChange} />
          <input name="email" placeholder="Email" value={resume.email} onChange={(e) => setResume({ ...resume, email: e.target.value })} />
          <input name="phone" placeholder="Phone" value={resume.personal.phone} onChange={handlePersonalChange} />
          <input type="date" name="dateOfBirth" value={resume.personal.dateOfBirth} onChange={handlePersonalChange} />
          <input name="address" placeholder="Address" value={resume.personal.address} onChange={handlePersonalChange} />
          <input name="nationality" placeholder="Nationality" value={resume.personal.nationality} onChange={handlePersonalChange} />
          <input name="gender" placeholder="Gender" value={resume.personal.gender} onChange={handlePersonalChange} />
          <input name="religion" placeholder="Religion" value={resume.personal.religion} onChange={handlePersonalChange} />
        </div>

        <h2>Summary</h2>
        <textarea placeholder="Summary" value={resume.summary} onChange={(e) => setResume({ ...resume, summary: e.target.value })} />

        <h2>Education</h2>
        {resume.education.map((edu, i) => (
          <div key={i}>
            <input name="degree" placeholder="Degree" value={edu.degree} onChange={(e) => handleEducationChange(i, e)} />
            <input name="college" placeholder="College" value={edu.college} onChange={(e) => handleEducationChange(i, e)} />
            <input name="start_yr" placeholder="Start Year" value={edu.start_yr} onChange={(e) => handleEducationChange(i, e)} />
            <input name="end_yr" placeholder="End Year" value={edu.end_yr} onChange={(e) => handleEducationChange(i, e)} />
            <input name="grade" placeholder="Grade" value={edu.grade} onChange={(e) => handleEducationChange(i, e)} />
          </div>
        ))}
        <button type="button" onClick={addEducation}>+ Add Education</button>

        <h2>Skills</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <input
            placeholder="Add skill"
            value={skillInput}
            onChange={(e) => setSkillInput(e.target.value)}
          />
          <button type="button" className='getdetails-btn' style={{width: "10%"}} onClick={addSkill}>Add</button>
        </div>

        <div style={{ marginTop: "10px" }}>
          {resume.skills.map((skill, index) => (
            <span key={index} style={{ padding: "5px 10px", margin: "5px", borderRadius: "5px", display: "inline-block" }}>
              {skill}
              <button className='getdetails-btn' style={{ marginLeft: "8px", cursor: "pointer" }} onClick={() => removeSkill(index)} >
                <MdCancel />
              </button>
            </span>
          ))}
        </div>

        <h2>Projects</h2>
        {resume.projects.map((proj, i) => (
          <div key={i}>
            <input name="title" placeholder="Project Title" value={proj.title} onChange={(e) => { const arr = [...resume.projects]; arr[i].title = e.target.value; setResume({ ...resume, projects: arr }) }} />
            <input name="description" placeholder="Description" value={proj.description} onChange={(e) => { const arr = [...resume.projects]; arr[i].description = e.target.value; setResume({ ...resume, projects: arr }) }} />
            <input name="techStack" placeholder="Tech Stack" value={proj.techStack} onChange={(e) => { const arr = [...resume.projects]; arr[i].techStack = e.target.value; setResume({ ...resume, projects: arr }) }} />
            <input name="link" placeholder="Link" value={proj.link} onChange={(e) => { const arr = [...resume.projects]; arr[i].link = e.target.value; setResume({ ...resume, projects: arr }) }} />
          </div>
        ))}

        <h2>Experience</h2>
        {resume.experience.map((exp, i) => (
          <div key={i}>
            <input name="company" placeholder="Company" value={exp.company} onChange={(e) => { const arr = [...resume.experience]; arr[i].company = e.target.value; setResume({ ...resume, experience: arr }) }} />
            <input name="role" placeholder="Role" value={exp.role} onChange={(e) => { const arr = [...resume.experience]; arr[i].role = e.target.value; setResume({ ...resume, experience: arr }) }} />
            <input name="duration" placeholder="Duration" value={exp.duration} onChange={(e) => { const arr = [...resume.experience]; arr[i].duration = e.target.value; setResume({ ...resume, experience: arr }) }} />
            <input name="description" placeholder="Description" value={exp.description} onChange={(e) => { const arr = [...resume.experience]; arr[i].description = e.target.value; setResume({ ...resume, experience: arr }) }} />
          </div>
        ))}

        <h2>Achievements</h2>
        <input placeholder="Add achievement" onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()

            const value = e.target.value.trim()
            if (!value) return

            setResume(prev => ({
              ...prev,
              achievements: [...prev.achievements, value]
            }))

            e.target.value = ""
          }
        }} />

        <h2>Languages</h2>
        <input placeholder="Add language" onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()

            const value = e.target.value.trim()
            if (!value) return

            setResume(prev => ({
              ...prev,
              languages: [...prev.languages, value]
            }))

            e.target.value = ""
          }
        }} />

        <h2>Hobbies</h2>
        <input placeholder="Add hobby" onKeyDown={(e) => {
          if (e.key === "Enter") {
            e.preventDefault()

            const value = e.target.value.trim()
            if (!value) return

            setResume(prev => ({
              ...prev,
              hobbies: [...prev.hobbies, value]
            }))

            e.target.value = ""
          }
        }} /> <br /><br />

        <button type="submit" className='getdetails-btn'>Submit</button>
      </form>
    </div>
  )
}

export default WithNavigation(Getdetails)
