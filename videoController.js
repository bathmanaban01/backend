const Video = require('../models/Video');

exports.createVideo = async (req, res) => {
  try {
    const { title, youtubeUrl } = req.body;
    const video = await Video.create({ title, youtubeUrl });
    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if(!video) return res.status(404).json({ message: 'Not found' });
    await video.remove();
    res.json({ message: 'Video removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
