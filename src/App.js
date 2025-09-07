import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./screens/home";
import Details from "./screens/details";
import BookShow from "./screens/BookShow";
import Confirmation from "./screens/confirm";
import axios from "axios";

const App = () => {
  const baseUrl = "http://localhost:8085/"; 
  const [movies, setMovies] = useState([]);  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get(`${baseUrl}movies`)
      .then(response => {
        console.log("Movies data received:", response.data);
        setMovies(response.data); // Assuming the API returns an array of movies
        setLoading(false);
      })
      .catch(error => {
        console.error("Error fetching movies:", error);
        setError("Failed to fetch movies.");
        setLoading(false);
      });
  }, []);

  return (
    <Router>
      <div className="main-container">
        <Routes>
          <Route exact path="/" element={<Home movies={movies} />} />
          <Route path="/movie/:id" element={<Details baseUrl={baseUrl} />} />
          <Route path="/bookshow/:id" element={<BookShow baseUrl={baseUrl} />} />
          <Route path="/confirm/:id" element={<Confirmation baseUrl={baseUrl} />} />
        </Routes>

        <h1>Movie List:</h1>
        {loading ? (
          <p>Loading movies...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <>
            {movies.length > 0 ? (
              <ul>
                {movies.map((movie, index) => (
                  <li key={movie._id || index}>
                    <h3>{movie.title || "Untitled"}</h3>
                    <p><strong>Genre:</strong> {movie.genre || "Unknown"}</p>
                    <p><strong>Release Year:</strong> {movie.releaseYear || "Unknown"}</p>
                    <p><strong>Director:</strong> {movie.director || "Unknown"}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p>No movies available.</p>
            )}
          </>
        )}
      </div>
    </Router>
  );
};

export default App;
