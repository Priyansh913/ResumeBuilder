import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { IoReader } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { FaTrash } from 'react-icons/fa6';
import "./Interface.css"

export default function Interface() {
  const [data, setData] = useState([])
  const navigate = useNavigate()
  const token = localStorage.getItem("token")

  useEffect (() => {
    if (!token) {
      navigate("/")
      return 
    }
    axios.get("https://my-backend-resumebuilder.onrender.com/get-user-details", {
      headers: {
        Authorization: `Bearer ${token}` 
      }
    })  
      .then((res) => {
        console.log("API Response:", res.data);

        if (Array.isArray(res.data)) {
          setData(res.data);
        } else if (Array.isArray(res.data.data)) {
          setData(res.data.data);
        } else {
          setData([]); 
        }
      })
    .catch ((error) => {
       return alert(error)
    })
  }, [navigate, token])

  // const displayUserDetails = (id) => {
  //   axios.get(`http://localhost:8080/specific-usr-detail/${id}`, {
  //     headers: {
  //       Authorization: `Bearer ${token}`
  //     }
  //   })
  //   .then ((res) => {
  //       setUsrData(res.data)
  //       console.log(res.data)

  //       navigate(`/resume/defaultres/${id}`, { state: res.data })
  //   })
  //   .catch ((err) => {
  //       console.log(err)
  //   })
  // }

  const displayUserDetails = (id) => {
    navigate(`/resume/${id}`);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete?")

    if (!confirmDelete) return

    axios.delete(`https://my-backend-resumebuilder.onrender.com/delete-usr-detail/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    })
      .then(() => {
        setData(prev => prev.filter(item => item._id !== id))
      })
      .catch(err => console.log(err))
  }

  const handleUpdate = (id) => {
    navigate(`/resume/update/${id}`)
  }

  const addResume = () => {
    navigate("/getdetails/")
  }

  return (
    <div className="int-container">
      <div className="header">
        <h1>Resumes</h1>
        <button className="add-btn" onClick={addResume}>+ Add New</button>
      </div>

      <div className="grid">
        {data.map((d) => (
          <div key={d._id} className="card">

            <h3 className="title">{d.personal.title}</h3>

            <p className="date">
              Last Updated: {new Date().toLocaleString()}
            </p>

            <div className="actions">
              <span onClick={() => displayUserDetails(d._id)}><IoReader /></span>
              <span onClick={() => handleUpdate(d._id)}><MdEdit /></span>
              <span onClick={() => handleDelete(d._id)}><FaTrash /></span>
            </div>

          </div>
        ))}
      </div>

      <button className='add-btn' onClick={() => navigate("/home")}>Go Back</button>
    </div>
  )
}