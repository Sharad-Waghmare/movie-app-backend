const express = require("express");
const multer = require("multer");
const path = require("path");
const {
  getMovies,
  getSortedMovies,
  searchMovies,
  addMovie,
  updateMovie,
  deleteMovie,
} = require("../controllers/movieController");
const { protect, admin } = require("../middleware/authMiddleware");

const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, "uploads/");
  },
  filename(req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// public
router.get("/", getMovies);
router.get("/sorted", getSortedMovies);
router.get("/search", searchMovies);

// admin
router.post("/", protect, admin, upload.single("image"), addMovie);
router.put("/:id", protect, admin, upload.single("image"), updateMovie);
router.delete("/:id", protect, admin, deleteMovie);

module.exports = router;
