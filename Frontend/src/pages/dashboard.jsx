import React, { useState } from "react";
import { uploadFile } from "../services/excelService";
import axios from "axios";
import "./dashboard.css";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  // ===== State =====
  const [file, setFile] = useState(null); // uploaded file
  const [data, setData] = useState([]); // parsed Excel JSON
  const [isDragging, setIsDragging] = useState(false); // for drag-drop style
  const [chartType, setChartType] = useState(""); // selected chart type
  const [chartResult, setChartResult] = useState(null); // chart JSON from backend

  // ===== File Handlers =====
  const handleFileChange = (e) => setFile(e.target.files[0]);
  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    setFile(e.dataTransfer.files[0]);
  };
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);

  // ===== Upload Excel File =====
  const handleUpload = async () => {
    if (!file) return alert("Please select a file first");
    try {
      const token = localStorage.getItem("token");
      const result = await uploadFile(file, token);
      setData(result.data); // store parsed JSON
    } catch (error) {
      console.error(error);
      alert("Upload failed, check console!");
    }
  };

  // ===== Generate Chart =====
  const handleGenerateChart = async () => {
    if (!chartType) return alert("Select chart type first");
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post(
        "http://localhost:5000/api/excel/generate-chart",
        { data, chartType },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setChartResult(res.data); // store chart response
    } catch (err) {
      console.error(err);
      alert("Chart generation failed!");
    }
  };

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Welcome, {user?.name}!</h1>
      <p className="dashboard-text">Upload Excel & generate 3D charts.</p>

      {/* ===== Drag & Drop Area ===== */}
      <div
        className={`upload-dropzone ${isDragging ? "dragging" : ""}`}
        onClick={() => document.getElementById("fileUpload").click()}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
      >
        {file ? (
          <p>📂 {file.name}</p>
        ) : (
          <p>
            📂 Drag & Drop your Excel file here
            <br />
            or click to browse
          </p>
        )}
        <input
          type="file"
          id="fileUpload"
          accept=".xls, .xlsx"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
        <button onClick={handleUpload}>Upload File</button>
      </div>

      {/* ===== Show Uploaded Data ===== */}
      {data.length > 0 && (
        <div className="data-preview">
          <h3>Uploaded Data:</h3>
          <pre>{JSON.stringify(data, null, 2)}</pre>

          {/* ===== Chart Type Selection ===== */}
          <div style={{ marginTop: "1rem" }}>
            <label>Select Chart Type:</label>
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              style={{ marginLeft: "0.5rem" }}
            >
              <option value="">--Choose--</option>
              <option value="bar3D">3D Bar Chart</option>
              <option value="line3D">3D Line Chart</option>
              <option value="pie3D">3D Pie Chart</option>
            </select>
            <button
              onClick={handleGenerateChart}
              style={{ marginLeft: "1rem" }}
            >
              Generate Chart
            </button>
          </div>
        </div>
      )}

      {/* ===== Show Chart Result ===== */}
      {chartResult && (
        <div style={{ marginTop: "1rem" }}>
          <h3>Chart Result:</h3>
          <pre>{JSON.stringify(chartResult, null, 2)}</pre>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
