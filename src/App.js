import React, { useState } from "react";
import "./App.css";

function App() {

  const [movie, setMovie] = useState("");
  const [movies, setMovies] = useState([]);

  const searchMovie = async () => {

    const response = await fetch(
      `https://www.omdbapi.com/?s=${movie}&apikey=thewdb`
    );

    const data = await response.json();

    if (!data.Search) {
      alert("Movie not found");
      return;
    }

    // Fetch full details including ratings
    const detailedMovies = await Promise.all(

      data.Search.map(async (item) => {

        const res = await fetch(
          `https://www.omdbapi.com/?i=${item.imdbID}&apikey=thewdb`
        );

        return await res.json();
      })
    );

    setMovies(detailedMovies);
  };

  return (
    <div className="app">

      <h1>Movie Search App</h1>

      <div className="search-box">

        <input
          type="text"
          placeholder="Enter movie name"
          value={movie}
          onChange={(e) => setMovie(e.target.value)}
        />

        <button onClick={searchMovie}>
          Search
        </button>

      </div>

      <div className="movie-container">

        {movies.map((item) => (

          <div className="movie-card" key={item.imdbID}>

            <img
              src={
                item.Poster !== "N/A"
                  ? item.Poster
                  : "https://via.placeholder.com/200"
              }
              alt={item.Title}
            />

            <h3>{item.Title}</h3>

            <p>Year: {item.Year}</p>

            <p>IMDb Rating: ⭐ {item.imdbRating}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default App;