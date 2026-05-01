import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import "./UpdateResume.css"
import { MdCancel } from "react-icons/md";
import { WithNavigation } from '../../utils/WithNavigation';

function UpdateResume(props) {
  const { id } = useParams()

  const [resume, setResume] = useState({
    personal: {
      title: "", fullname: "", phone: "", dateOfBirth: "",
      address: "", nationality: "", gender: "", religion: ""
    },
    summary: "",
    education: [{ degree: "", college: "", start_yr: "", end_yr: "", grade: "" }],
    skills: [],
    projects: [{ title: "", description: "", techStack: "", link: "" }],
    experience: [{ company: "", role: "", duration: "", description: "" }],
    email: "",
    achievements: [],
    languages: [],
    hobbies: []
  })

  const token = localStorage.getItem("token")
  const [skillInput, setSkillInput] = useState("")

  useEffect(() => {
    axios.get(`http://localhost:8080/specific-usr-detail/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then((res) => {
        const { _id, ...data } = res.data

        setResume({
          personal: { ...resume.personal, ...data.personal },
          summary: data.summary || "",
          education: data.education || [{ degree: "", college: "", start_yr: "", end_yr: "", grade: "" }],
          skills: data.skills || [],
          projects: data.projects || [{ title: "", description: "", techStack: "", link: "" }],
          experience: data.experience || [{ company: "", role: "", duration: "", description: "" }],
          email: data.email || "",
          achievements: data.achievements || [],
          languages: data.languages || [],
          hobbies: data.hobbies || []
        })
      })
      .catch((err) => console.log(err))
  }, [id])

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
    setResume({ ...resume, education: [...resume.education, { degree: "", college: "", start_yr: "", end_yr: "", grade: "" }] })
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

  const submitData = async (e) => {
    e.preventDefault()

    try {
      await axios.put(
        `http://localhost:8080/update-usr-details/${id}`,
        resume, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Updated successfully")
      props.navigate("/resume")

    } catch (err) {
      console.log(err)
    }
  }

  return (
    <div className='getdetails-div'>
      <h1 className='getdetails-h1'>Update Resume</h1>

      <form className='getdetail-form' onSubmit={submitData}>
        <div className='input-divs'>
          <h2>Title</h2>
          <input name="title" value={resume.personal.title || ""} onChange={handlePersonalChange} />
        </div>
        
        <h2>Personal Information </h2>
        <div className='input-div-grid'>
          <input name="fullname" value={resume.personal.fullname || ""} onChange={handlePersonalChange} />
          <input name="email" value={resume.email || ""} onChange={(e) => setResume({ ...resume, email: e.target.value })} />
          <input name="phone" value={resume.personal.phone || ""} onChange={handlePersonalChange} />
          <input type="date" name="dateOfBirth" value={resume.personal.dateOfBirth?.split("T")[0] || ""} onChange={handlePersonalChange} />
          <input name="address" value={resume.personal.address || ""} onChange={handlePersonalChange} />
          <input name="nationality" value={resume.personal.nationality || ""} onChange={handlePersonalChange} />
          <input name="gender" value={resume.personal.gender || ""} onChange={handlePersonalChange} />
          <input name="religion" value={resume.personal.religion || ""} onChange={handlePersonalChange} />
        </div>

        <h2>Summary</h2>
        <textarea value={resume.summary || ""} onChange={(e) => setResume({ ...resume, summary: e.target.value })} />

        <h2>Education</h2>
        {resume.education.map((edu, i) => (
          <div key={i}>
            <input name="degree" value={edu.degree || ""} onChange={(e) => handleEducationChange(i, e)} />
            <input name="college" value={edu.college || ""} onChange={(e) => handleEducationChange(i, e)} />
            <input name="start_yr" value={edu.start_yr || ""} onChange={(e) => handleEducationChange(i, e)} />
            <input name="end_yr" value={edu.end_yr || ""} onChange={(e) => handleEducationChange(i, e)} />
            <input name="grade" value={edu.grade || ""} onChange={(e) => handleEducationChange(i, e)} />
          </div>
        ))}
        <button type="button" onClick={addEducation}>+ Add Education</button>

        <h2>Skills</h2>
        <input value={skillInput} onChange={(e) => setSkillInput(e.target.value)} />
        <button type="button" onClick={addSkill}>Add</button>

        {resume.skills.map((skill, i) => (
          <span key={i} style={{ padding: "5px 10px", margin: "5px", borderRadius: "5px", display: "inline-block" }}>
            {skill}  
            <button type="button" onClick={() => removeSkill(i)}>
              <MdCancel />
            </button>
          </span>
        ))}

        <button type="submit" className='getdetails-btn'>
          Update Resume
        </button>
      </form>
    </div>
  )
}

export default WithNavigation(UpdateResume)