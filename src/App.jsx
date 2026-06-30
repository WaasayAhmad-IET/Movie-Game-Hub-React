import React, { useState } from "react";
import Header from "./Components/Header";
import Hero from "./Components/Hero";
import Movies from "./Components/Movies";
import Games from "./Components/Games";
import About from "./Components/About";
import Footer from "./Components/Footer";
import Favorites from "./Components/Favorites";
import Chatbot from "./Components/Chatbot";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  const toggleMode = () => setDarkMode(!darkMode);

  const toggleFavorites = () => setShowFavorites(!showFavorites);

  const addFavorite = (movie) => {
    if (!favorites.includes(movie)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFavorite = (movie) => {
    setFavorites(favorites.filter((fav) => fav !== movie));
  };

  return (
    <div className={darkMode ? "app dark-mode" : "app"} style={{width:'100%'}}>
      <Header toggleMode={toggleMode} darkMode={darkMode} toggleFavorites={toggleFavorites} favoritesCount={favorites.length} />
      <Hero searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
      <Movies searchQuery={searchQuery} favorites={favorites} addFavorite={addFavorite} removeFavorite={removeFavorite} />
      <Games searchQuery={searchQuery} favorites={favorites} addFavorite={addFavorite} removeFavorite={removeFavorite} />
      <About />
      <Footer />

      <Favorites 
        showFavorites={showFavorites} 
        toggleFavorites={toggleFavorites} 
        favorites={favorites} 
        removeFavorite={removeFavorite} 
      />

      <Chatbot />
    </div>
  );
}

export default App;
