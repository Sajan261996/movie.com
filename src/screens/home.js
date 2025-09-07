import React, { useEffect, useState } from "react";
import "../style/home.css";
import Header from "../components/header";
import { Grid, Card, CardContent } from "@mui/material";
import axios from "axios";
import FilterForm from "../components/FilterForm";
import { useNavigate } from "react-router-dom";

const Home = ({ baseUrl }) => {
  const [movieName, setMovieName] = useState("");
  const [upcomingMovies, setUpcomingMovies] = useState([]);
  const [releasedMovies, setReleasedMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const [artists, setArtists] = useState([]);
  const [genresList, setGenresList] = useState([]);
  const [artistsList, setArtistsList] = useState([]);
  const [releaseDateStart, setReleaseDateStart] = useState("");
  const [releaseDateEnd, setReleaseDateEnd] = useState("");
  const navigate = useNavigate();

  // Debugging: Check if baseUrl is correct
  console.log("Base URL:", baseUrl);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [upcomingRes, releasedRes, genresRes, artistsRes] = await Promise.all([
          axios.get(`${baseUrl}movies?status=PUBLISHED`),
          axios.get(`${baseUrl}movies?status=RELEASED`),
          axios.get(`${baseUrl}genres`),
          axios.get(`${baseUrl}artists`),
        ]);

        console.log("Upcoming Movies:", upcomingRes.data);
        console.log("Released Movies:", releasedRes.data);
        console.log("Genres:", genresRes.data);
        console.log("Artists:", artistsRes.data);

        setUpcomingMovies(upcomingRes.data.movies || []);
        setReleasedMovies(releasedRes.data.movies || []);
        setGenresList(genresRes.data.genres || []);
        setArtistsList(artistsRes.data || []);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, [baseUrl]);

  const handleMovieClick = (id) => navigate(`/movie/${id}`);

  const handleFilterApply = async () => {
    let queryString = "?status=RELEASED";
    if (movieName) queryString += `&title=${encodeURIComponent(movieName)}`;
    if (genres.length) queryString += `&genres=${genres.join(",")}`;
    if (artists.length) queryString += `&artists=${artists.join(",")}`;
    if (releaseDateStart) queryString += `&start_date=${releaseDateStart}`;
    if (releaseDateEnd) queryString += `&end_date=${releaseDateEnd}`;

    console.log("Applying filter with:", { movieName, genres, artists, releaseDateStart, releaseDateEnd });

    try {
      const response = await axios.get(`${baseUrl}movies${queryString}`);
      console.log("Filtered Movies:", response.data);
      setReleasedMovies(response.data.movies || []);
    } catch (error) {
      console.error("Error filtering movies:", error);
    }
  };

  return (
    <div>
      <Header baseUrl={baseUrl} />
      <div className="container">
        <div className="left-section">
          <h2 className="upcoming-movies-heading">Upcoming Movies</h2>
          <Grid container spacing={2} className="grid-list-upcoming-movies">
            {upcomingMovies.length ? (
              upcomingMovies.map((movie) => (
                <Grid item xs={12} sm={6} md={4} lg={3} key={movie._id}>
                  <img
                    src={movie.poster_url || "/default-poster.png"}
                    className="movie-poster"
                    alt={movie.title}
                  />
                  <h3>{movie.title}</h3>
                </Grid>
              ))
            ) : (
              <p>No upcoming movies available</p>
            )}
          </Grid>
        </div>
        <div className="right-section">
          <Card>
            <CardContent>
              <FilterForm
                movieName={movieName}
                setMovieName={setMovieName}
                genres={genres}
                setGenres={setGenres}
                artists={artists}
                setArtists={setArtists}
                releaseDateStart={releaseDateStart}
                setReleaseDateStart={setReleaseDateStart}
                releaseDateEnd={releaseDateEnd}
                setReleaseDateEnd={setReleaseDateEnd}
                applyFilter={handleFilterApply}
                genresList={genresList}
                artistsList={artistsList}
              />
            </CardContent>
          </Card>
        </div>
      </div>
      <div className="released-movies-section">
        <h2 className="released-movies-heading">Booking Available</h2>
        <Grid container spacing={2} className="grid-list-released-movies">
          {releasedMovies.length ? (
            releasedMovies.map((movie) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={movie._id}>
                <Card onClick={() => handleMovieClick(movie._id)} className="released-movie-card">
                  <img
                    src={movie.poster_url || "/default-poster.png"}
                    className="movie-poster"
                    alt={movie.title}
                  />
                  <CardContent>
                    <h3>{movie.title}</h3>
                    <p>Release Date: {new Date(movie.release_date).toDateString()}</p>
                  </CardContent>
                </Card>
              </Grid>
            ))
          ) : (
            <p>No released movies available</p>
          )}
        </Grid>
      </div>
    </div>
  );
};

export default Home;
