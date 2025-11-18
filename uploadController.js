exports.uploadSingleFile = (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No file uploaded" });
    }

    const fileUrl = `/uploads/${req.uploadType}Images/${req.file.filename}`;

    return res.json({
      success: true,
      message: "File uploaded successfully",
      fileUrl,
      fileName: req.file.filename,
    });
  } catch (err) {
    console.error("Upload error:", err);
    return res.status(500).json({ success: false, error: err.message });
  }
};
