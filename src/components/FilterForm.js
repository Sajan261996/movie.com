import React from "react";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import "../style/FilterForm.css";

const FilterForm = ({
  movieName,
  setMovieName,
  genres,
  setGenres,
  artists,
  setArtists,
  releaseDateStart,
  setReleaseDateStart,
  releaseDateEnd,
  setReleaseDateEnd,
  applyFilter,
  genresList = [],
  artistsList = [],
}) => {
  return (
    <div className="filter-form">
      <Typography variant="h6" color="textSecondary" gutterBottom>
        FIND MOVIES BY:
      </Typography>

      {/* Movie Name */}
      <FormControl fullWidth margin="normal">
        <TextField
          label="Movie Name"
          value={movieName}
          onChange={(e) => setMovieName(e.target.value)}
          variant="outlined"
        />
      </FormControl>

      {/* Genres Selection */}
      <FormControl fullWidth margin="normal">
        <InputLabel id="genres-label">Genres</InputLabel>
        <Select
          labelId="genres-label"
          multiple
          value={genres}
          onChange={(e) => setGenres(e.target.value)}
          renderValue={(selected) => selected.join(", ")}
        >
          {genresList.map((genre) => (
            <MenuItem key={genre.id} value={genre.genre}>
              <Checkbox checked={genres.includes(genre.genre)} />
              <ListItemText primary={genre.genre} />
            </MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Artists Selection */}
      <FormControl fullWidth margin="normal">
        <InputLabel id="artists-label">Artists</InputLabel>
        <Select
          labelId="artists-label"
          multiple
          value={artists}
          onChange={(e) => setArtists(e.target.value)}
          renderValue={(selected) => selected.join(", ")}
        >
          {artistsList.map((artist) => {
            const fullName = `${artist.first_name} ${artist.last_name}`;
            return (
              <MenuItem key={artist.id} value={fullName}>
                <Checkbox checked={artists.includes(fullName)} />
                <ListItemText primary={fullName} />
              </MenuItem>
            );
          })}
        </Select>
      </FormControl>

      {/* Release Date Start */}
      <FormControl fullWidth margin="normal">
        <TextField
          label="Release Date Start"
          type="date"
          value={releaseDateStart}
          onChange={(e) => setReleaseDateStart(e.target.value)}
          InputLabelProps={{ shrink: true }}
          variant="outlined"
        />
      </FormControl>

      {/* Release Date End */}
      <FormControl fullWidth margin="normal">
        <TextField
          label="Release Date End"
          type="date"
          value={releaseDateEnd}
          onChange={(e) => setReleaseDateEnd(e.target.value)}
          InputLabelProps={{ shrink: true }}
          variant="outlined"
        />
      </FormControl>

      {/* Apply Button */}
      <FormControl fullWidth margin="normal">
        <Button onClick={applyFilter} variant="contained" color="primary">
          APPLY
        </Button>
      </FormControl>
    </div>
  );
};

export default FilterForm;
