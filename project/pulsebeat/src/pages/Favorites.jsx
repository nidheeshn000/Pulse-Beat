import { useContext } from "react";

import { MusicContext } from "../context/MusicContext";

import BackButton from "../components/BackButton";

import "../styles/Home.css";

const Favorites = () => {
  const { songs, toggleFavorite } =
    useContext(MusicContext);

  const favoriteSongs = songs.filter(
    (song) => song.favorite
  );

  return (
    <div className="container">
      <BackButton />

      <h1 className="title">❤️ Favorite Songs</h1>

      <div className="song-grid">
        {favoriteSongs.length > 0 ? (
          favoriteSongs.map((song) => (
            <div className="song-card" key={song.id}>
              <img
                src={song.image}
                alt={song.title}
              />

              <h2>{song.title}</h2>

              <p>{song.artist}</p>

              <button
                className="fav-btn"
                onClick={() =>
                  toggleFavorite(song.id)
                }
              >
                Remove
              </button>
            </div>
          ))
        ) : (
          <p>No favorite songs yet.</p>
        )}
      </div>
    </div>
  );
};

export default Favorites;