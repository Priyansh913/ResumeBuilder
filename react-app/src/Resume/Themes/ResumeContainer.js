import React, { useEffect, useState } from "react";
import axios from "axios";
import { useLocation, useParams, useNavigate } from "react-router-dom";
import html2pdf from "html2pdf.js";
import ResumeRenderer from "./ResumeRenderer";

export default function ResumeContainer() {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();

  const [resume, setResume] = useState(location.state || null);

  useEffect(() => {
    if (!resume && id) {
      const token = localStorage.getItem("token");

      axios
        .get(`https://my-backend-resumebuilder.onrender.com/specific-usr-detail/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        })
        .then((res) => setResume(res.data))
        .catch((err) => console.log(err));
    }
  }, [id, resume]);

  const [theme, setTheme] = useState(
    localStorage.getItem("selectedTheme") || "theme1"
  );

  useEffect(() => {
    localStorage.setItem("selectedTheme", theme);
  }, [theme]);

  const handleDownload = () => {
    const element = document.getElementById("resume-preview");

    if (!element) return;

    const opt = {
      margin: 0,
      filename: `${
        resume?.personal?.fullname?.replace(/\s+/g, "_") || "resume"
      }.pdf`,
      image: { type: "jpeg", quality: 1 },
      html2canvas: { scale: 2 },
      jsPDF: {
        unit: "in",
        format: "a4",
        orientation: "portrait",
      },
      pagebreak: {
        mode: ["css", "legacy"],
      },
    };

    html2pdf().set(opt).from(element).save();
  };

  if (!resume) {
    return <div>Loading...</div>;
  }

  return (
    <section style={{ backgroundColor: "#eaeaea", minHeight: "100vh" }}>
      
      <div style={{ padding: "20px" }}>
        <button onClick={() => navigate(-1)} style={btnStyle}>
            Go Back
        </button>

        <button onClick={handleDownload} style={btnStyle}>
            Download PDF
        </button>

        {/* 🎨 Theme Switch Buttons */}
        <button onClick={() => setTheme("theme1")} style={btnStyle}>
            Theme 1
        </button>

        <button onClick={() => setTheme("theme2")} style={btnStyle}>
            Theme 2
        </button>

        <button onClick={() => setTheme("theme3")} style={btnStyle}>
            Theme 3
        </button>
      </div>
      <div id="resume-preview">
        <ResumeRenderer theme={theme} data={resume} />
      </div>

    </section>
  );
}

// 🔹 Simple button styling (optional)
const btnStyle = {
  marginRight: "10px",
  padding: "10px 15px",
  backgroundColor: "#333",
  color: "#fff",
  border: "none",
  cursor: "pointer",
  borderRadius: "5px",
};