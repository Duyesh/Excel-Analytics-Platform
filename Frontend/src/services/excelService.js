import axios from "axios";

// ===== Upload Excel File =====
export const uploadFile = async (file, token) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const res = await axios.post(
      "http://localhost:5000/api/excel/upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: token ? `Bearer ${token}` : undefined,
        },
      }
    );

    return res.data; // ✅ parsed JSON
  } catch (error) {
    console.error("Error uploading Excel", error);
    throw error;
  }
};

// ===== Generate Chart from JSON =====
export const generateChart = async (data, chartType, token) => {
  try {
    const res = await axios.post(
      "http://localhost:5000/api/excel/generate-chart",
      { data, chartType },
      { headers: { Authorization: token ? `Bearer ${token}` : undefined } }
    );
    return res.data; // ✅ chart-ready JSON
  } catch (err) {
    console.error("Error generating chart", err);
    throw err;
  }
};
