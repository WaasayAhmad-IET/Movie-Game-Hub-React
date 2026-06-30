import React from "react";
import { gamesData } from "../assets/data";

function Games({ searchQuery, favorites, addFavorite, removeFavorite }) {
  const filteredGames = gamesData.filter((game) =>
    game.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isFavorite = (game) => favorites.includes(game);

  return (
    <section id="games">
      <h2>Popular Games</h2>
      <div className="grid-container">
        {filteredGames.length > 0 ? (
          filteredGames.map((game, index) => (
            <div className="grid-item" key={index}>
              <p>{game}</p>
              <button 
                onClick={() => isFavorite(game) ? removeFavorite(game) : addFavorite(game)}
                className={isFavorite(game) ? "favorite-btn active" : "favorite-btn"}
              >
                {isFavorite(game) ? "❤️ Favorited" : "🤍 Add to Favorites"}
              </button>
            </div>
          ))
        ) : (
          <p>No games found</p>
        )}
      </div>
    </section>
  );
}

export default Games;
