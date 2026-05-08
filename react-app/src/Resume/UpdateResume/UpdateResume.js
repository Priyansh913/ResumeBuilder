import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import "./UpdateResume.css"
import { MdCancel } from "react-icons/md";
import { WithNavigation } from '../../utils/WithNavigation';

function UpdateResume(props) {
  const { id } = useParams()

  const [errmsg, setErrmsg] = useState("")
  const token = localStorage.getItem("token")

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

  const [skillInput, setSkillInput] = useState("")
  const [achievementInput, setAchievementInput] = useState("")
  const [languageInput, setLanguageInput] = useState("")
  const [hobbyInput, setHobbyInput] = useState("")

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://my-backend-resumebuilder.onrender.com/specific-usr-detail/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const { _id, ...data } = res.data

        setResume(prev => ({
          personal: { ...prev.personal, ...data.personal },
          summary: data.summary || "",
          education: data.education || [{ degree: "", college: "", start_yr: "", end_yr: "", grade: "" }],
          skills: data.skills || [],
          projects: data.projects || [{ title: "", description: "", techStack: "", link: "" }],
          experience: data.experience || [{ company: "", role: "", duration: "", description: "" }],
          email: data.email || "",
          achievements: data.achievements || [],
          languages: data.languages || [],
          hobbies: data.hobbies || []
        }))

      } catch (err) {
        console.log(err)
      }
    }

    fetchData()
  }, [id, token])

  const handlePersonalChange = (e) => {
    const { name, value } = e.target
    setResume(prev => ({
      ...prev,
      personal: { ...prev.personal, [name]: value }
    }))
    setErrmsg("")
  }

  const handleEducationChange = (i, e) => {
    const { name, value } = e.target
    setResume(prev => {
      const updated = [...prev.education]
      updated[i][name] = value
      return { ...prev, education: updated }
    })
  }

  const addEducation = () => {
    setResume(prev => ({
      ...prev,
      education: [...prev.education, { degree: "", college: "", start_yr: "", end_yr: "", grade: "" }]
    }))
  }

  const addItem = (field, value, setter) => {
    if (value.trim().length < 2) return
    setResume(prev => ({
      ...prev,
      [field]: [...prev[field], value]
    }))
    setter("")
  }

  const removeItem = (field, index) => {
    setResume(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }))
  }

  const submitData = async (e) => {
    e.preventDefault()

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!resume.personal.fullname || !resume.email) {
      setErrmsg("Full name and email are required")
      return
    }

    if (!emailRegex.test(resume.email)) {
      setErrmsg("Invalid email format")
      return
    }

    try {
      await axios.put(
        `https://my-backend-resumebuilder.onrender.com/update-usr-details/${id}`,
        resume,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      alert("Updated successfully")
      props.navigate("/resume")

    } catch (err) {
      let message = "Something went wrong"

      if (err.response) {
        message = err.response.data.msg || "Update failed"
      } else if (err.request) {
        message = "Server not responding"
      }

      setErrmsg(message)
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
          <input type="email" name="email" value={resume.email || ""} onChange={(e) => setResume(prev => ({ ...prev, email: e.target.value }))} />
          <input type="tel" name="phone" value={resume.personal.phone || ""} onChange={handlePersonalChange} />
          <input type="date" name="dateOfBirth" value={resume.personal.dateOfBirth?.split("T")[0] || ""} onChange={handlePersonalChange} />
          <input name="address" value={resume.personal.address || ""} onChange={handlePersonalChange} />
          <input name="nationality" value={resume.personal.nationality || ""} onChange={handlePersonalChange} />
          <input name="gender" value={resume.personal.gender || ""} onChange={handlePersonalChange} />
          <input name="religion" value={resume.personal.religion || ""} onChange={handlePersonalChange} />
        </div>

        <h2>Summary</h2>
        <textarea value={resume.summary || ""} onChange={(e) => setResume(prev => ({ ...prev, summary: e.target.value }))} />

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
        <button type="button" onClick={() => addItem("skills", skillInput, setSkillInput)}>Add</button>
        {resume.skills.map((skill, i) => (
          <span key={i}>
            {skill}
            <button type="button" onClick={() => removeItem("skills", i)}>
              <MdCancel />
            </button>
          </span>
        ))}
        
        <h2>Achievements</h2>
        <input value={achievementInput} onChange={(e) => setAchievementInput(e.target.value)} />
        <button type="button" onClick={() => addItem("achievements", achievementInput, setAchievementInput)}>Add</button>

        {resume.achievements.map((item, i) => (
          <span key={i}>
            {item}
            <button type="button" onClick={() => removeItem("achievements", i)}>
              <MdCancel />
            </button>
          </span>
        ))}

        <h2>Languages</h2>
        <input value={languageInput} onChange={(e) => setLanguageInput(e.target.value)} />
        <button type="button" onClick={() => addItem("languages", languageInput, setLanguageInput)}>Add</button>

        {resume.languages.map((item, i) => (
          <span key={i}>
            {item}
            <button type="button" onClick={() => removeItem("languages", i)}>
              <MdCancel />
            </button>
          </span>
        ))}

        <h2>Hobbies</h2>
        <input value={hobbyInput} onChange={(e) => setHobbyInput(e.target.value)} />
        <button type="button" onClick={() => addItem("hobbies", hobbyInput, setHobbyInput)}>Add</button>

        {resume.hobbies.map((item, i) => (
          <span key={i}>
            {item}
            <button type="button" onClick={() => removeItem("hobbies", i)}>
              <MdCancel />
            </button>
          </span>
        ))}
        {errmsg && <p className="error-text">{errmsg}</p>}

        <button type="submit" className='getdetails-btn'>
          Update Resume
        </button>
      </form>
    </div>
  )
}

export default WithNavigation(UpdateResume)