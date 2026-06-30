import React from "react";

function Favorites({ showFavorites, toggleFavorites, favorites, removeFavorite }) {
  if (!showFavorites) return null;

  return (
    <div className="favorites-modal-overlay" onClick={toggleFavorites}>
      <div className="favorites-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>My Favorites ❤️</h2>
          <button className="close-modal" onClick={toggleFavorites}>✖</button>
        </div>

        <div className="modal-body">
          {favorites.length > 0 && (
            <div className="favorites-modal-list">
              {favorites.map((favorite, index) => (
                <div className="modal-favorite-item" key={index}>
                  <span>{favorite}</span>
                  <button 
                    onClick={() => removeFavorite(favorite)} 
                    className="remove-btn"
                  >
                    ✖
                  </button>
                </div>
              ))}
            </div>
          )}

          {favorites.length === 0 && (
            <p className="no-favorites">No favorites yet! Add some movies or games 🎬🎮</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default Favorites;
