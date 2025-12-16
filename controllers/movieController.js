const Movie = require("../models/Movie");

const getMovies = async (req, res) => {
  const movies = await Movie.find();
  res.json(movies);
};

const getSortedMovies = async (req, res) => {
  const { sortBy, order = "asc" } = req.query;
  const sortOrder = order === "asc" ? 1 : -1;
  const movies = await Movie.find().sort({ [sortBy]: sortOrder });
  res.json(movies);
};

const searchMovies = async (req, res) => {
  const { query } = req.query;
  const movies = await Movie.find({
    $or: [
      { name: { $regex: query, $options: "i" } },
      { description: { $regex: query, $options: "i" } },
    ],
  });
  res.json(movies);
};

const addMovie = async (req, res) => {
  const { name, description, rating, releaseDate, duration } = req.body;

  const movie = await Movie.create({
    name,
    description,
    rating,
    releaseDate,
    duration,
    image: req.file ? req.file.path : null,
  });

  res.status(201).json(movie);
};

const updateMovie = async (req, res) => {
  const movie = await Movie.findById(req.params.id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });

  movie.name = req.body.name || movie.name;
  movie.description = req.body.description || movie.description;
  movie.rating = req.body.rating || movie.rating;
  movie.releaseDate = req.body.releaseDate || movie.releaseDate;
  movie.duration = req.body.duration || movie.duration;

  if (req.file) movie.image = req.file.path;

  const updated = await movie.save();
  res.json(updated);
};

const deleteMovie = async (req, res) => {
  await Movie.findByIdAndDelete(req.params.id);
  res.json({ message: "Movie removed" });
};

module.exports = {
  getMovies,
  getSortedMovies,
  searchMovies,
  addMovie,
  updateMovie,
  deleteMovie,
};

