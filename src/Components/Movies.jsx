import React from "react";
import { moviesData } from "../assets/data.js";

function Movies({ searchQuery, favorites, addFavorite, removeFavorite }) {
  const filteredMovies = moviesData.filter((movie) =>
    movie.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isFavorite = (movie) => favorites.includes(movie);

  return (
    <section id="movies">
      <h2>Top Movies</h2>
      <div className="grid-container">
        {filteredMovies.length > 0 ? (
          filteredMovies.map((movie, index) => (
            <div className="grid-item" key={index}>
              <p>{movie}</p>
              <button 
                onClick={() => isFavorite(movie) ? removeFavorite(movie) : addFavorite(movie)}
                className={isFavorite(movie) ? "favorite-btn active" : "favorite-btn"}
              >
                {isFavorite(movie) ? "❤️ Favorited" : "🤍 Add to Favorites"}
              </button>
            </div>
          ))
        ) : (
          <p>No movies found</p>
        )}
      </div>
    </section>
  );
}

export default Movies;
