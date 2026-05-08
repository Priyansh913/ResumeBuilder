import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "./Theme3.css";

export default function Theme3({ data }) {
  if (!data) return <div>Loading...</div>;

  return (
    <div className="t3-container">

      {/* LEFT SIDEBAR */}
      <div className="t3-left">
        <h1 className="t3-name">{data?.personal?.fullname}</h1>
        <p className="t3-title">{data?.personal?.title}</p>

        <div className="t3-section">
          <h3 style={{color: "#ccc"}}>Contact</h3>
          <p><FaPhoneAlt /> {data?.personal?.phone}</p>
          <p><MdEmail /> {data?.email}</p>
          <p><FaLocationDot /> {data?.personal?.address}</p>
        </div>

        <div className="t3-section">
          <h3 style={{color: "#ccc"}}>Skills</h3>
          <ul>
            {data?.skills?.map((skill, i) => (
              <li key={i}>{skill}</li>
            ))}
          </ul>
        </div>

        <div className="t3-section">
          <h3 style={{color: "#ccc"}}>Languages</h3>
          <ul>
            {data?.languages?.map((lang, i) => (
              <li key={i}>{lang}</li>
            ))}
          </ul>
        </div>

      <div className="t3-section">
          <h3 style={{color: "#ccc"}}>Hobbies</h3>
          <ul>
            {data?.hobbies?.map((hobby, i) => (
              <li key={i}>{hobby}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* RIGHT CONTENT */}
      <div className="t3-right">

        <div className="t3-section">
          <h2>About Me</h2>
          <p>{data?.summary}</p>
        </div>

        <div className="t3-section">
          <h2>Experience</h2>
          {data?.experience?.map((exp, i) => (
            <div key={i} className="t3-block">
              <h4>{exp.role} - {exp.company}</h4>
              <span>{exp.duration}</span>
              <p>{exp.description}</p>
            </div>
          ))}
        </div>

        <div className="t3-section">
          <h2>Projects</h2>
          {data?.projects?.map((proj, i) => (
            <div key={i} className="t3-block">
              <h4>{proj.title}</h4>
              <p>{proj.description}</p>
              <p><b>Tech:</b> {proj.techStack}</p>
              <a href={proj.link} target="_blank" rel="noreferrer">
                {proj.link}
              </a>
            </div>
          ))}
        </div>

        <div className="t3-section">
          <h2>Education</h2>
          {data?.education?.map((edu, i) => (
            <div key={i} className="t3-block">
              <h4>{edu.degree}</h4>
              <p>{edu.college}</p>
              <span>{edu.start_yr} - {edu.end_yr}</span>
              <p>Score: {edu.grade}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}