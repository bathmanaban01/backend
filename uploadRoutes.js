const express = require("express");
const router = express.Router();
const upload = require("../config/multerConfig");

// Controller
const { uploadSingleFile } = require("../controllers/uploadController");

// 1️⃣ Upload Project Image
router.post(
  "/project",
  (req, res, next) => {
    req.uploadType = "project";
    next();
  },
  upload.single("image"),
  uploadSingleFile
);

// 2️⃣ Upload Blog Image
router.post(
  "/blog",
  (req, res, next) => {
    req.uploadType = "blog";
    next();
  },
  upload.single("image"),
  uploadSingleFile
);

// 3️⃣ Upload Service Image
router.post(
  "/service",
  (req, res, next) => {
    req.uploadType = "service";
    next();
  },
  upload.single("image"),
  uploadSingleFile
);

// 4️⃣ Upload Video Thumbnail
router.post(
  "/video",
  (req, res, next) => {
    req.uploadType = "video";
    next();
  },
  upload.single("image"),
  uploadSingleFile
);

module.exports = router;
