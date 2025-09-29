const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const XLSX = require('xlsx');
const protect = require('../middleware/authMiddleware');
const ExcelRecord = require('../models/ExcelRecords');

// ===== Storage config =====
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});

// ===== File filter (Excel only) =====
const fileFilter = (req, file, cb) => {
  const fileTypes = /xlsx|xls/;
  const extname = fileTypes.test(path.extname(file.originalname).toLowerCase());
  const allowedMimes = [
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "application/vnd.ms-excel"
  ];
  const mimetype = allowedMimes.includes(file.mimetype);

  if (extname && mimetype) cb(null, true);
  else cb(new Error("Only Excel files are allowed!"), false);
};

const upload = multer({ storage, fileFilter });

// ===== Upload route =====
router.post('/upload', protect, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const filePath = path.join(__dirname, '..', 'uploads', req.file.filename);
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const sheet = workbook.Sheets[sheetName];
    const jsonData = XLSX.utils.sheet_to_json(sheet);

    // Save to database
    const excelRecord = new ExcelRecord({
      user: req.user._id,
      filename: req.file.originalname,
      data: jsonData,
    });
    await excelRecord.save();

    res.json({
      message: 'Excel file uploaded and processed successfully',
      filename: req.file.filename,
      data: jsonData, // ✅ send parsed JSON
    });
  } catch (error) {
    console.error('❌ Error processing Excel file:', error.message);
    res.status(500).json({ error: error.message });
  }
});

// ===== Generate Chart route =====
router.post('/generate-chart', protect, (req, res) => {
  try {
    const { data, chartType } = req.body; // ✅ use frontend JSON
    if (!data || data.length === 0) return res.status(400).json({ error: 'No data provided' });

    // Prepare chart-friendly data
    const labels = [];
    const values = [];
    const firstRow = data[0];
    const keys = Object.keys(firstRow);

    data.forEach(row => {
      labels.push(row[keys[0]]);
      values.push(row[keys[1]] || 0);
    });

    res.json({
      message: 'Chart data prepared successfully',
      chartType,
      data: { labels, values },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to generate chart data' });
  }
});

module.exports = router;
