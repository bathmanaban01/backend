const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ---------------------------------------
// Create folder if it does not exist
// ---------------------------------------
const createFolder = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true });
  }
};

// ---------------------------------------
// Multer Storage Configuration
// Dynamic folder based on req.uploadType
// ---------------------------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath;

    switch (req.uploadType) {
      case "project":
        uploadPath = path.join(__dirname, "../../uploads/projectImages");
        break;

      case "blog":
        uploadPath = path.join(__dirname, "../../uploads/blogImages");
        break;

      case "service":
        uploadPath = path.join(__dirname, "../../uploads/serviceImages");
        break;

      case "video":
        uploadPath = path.join(__dirname, "../../uploads/videoThumbnails");
        break;

      default:
        uploadPath = path.join(__dirname, "../../uploads");
    }

    // Ensure folder exists
    createFolder(uploadPath);
    cb(null, uploadPath);
  },

  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    const filename = `${req.uploadType}-${Date.now()}${ext}`;
    cb(null, filename);
  },
});

// ---------------------------------------
// File Filter (Only images allowed)
// ---------------------------------------
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only image uploads are allowed"), false);
  }
};

// ---------------------------------------
// Multer Instance
// ---------------------------------------
const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
});

module.exports = upload;
