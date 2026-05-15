import {
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import { MusicContext } from "../context/MusicContext";

import "../styles/Home.css";

const Home = () => {
  const navigate = useNavigate();

  const audioRef = useRef(null);

  const songsSectionRef = useRef(null);

  const { songs, toggleFavorite } =
    useContext(MusicContext);

  const [loggedIn, setLoggedIn] =
    useState(false);

  const [showMenu, setShowMenu] =
    useState(false);

  const [currentSong, setCurrentSong] =
    useState(null);

  const [isPlaying, setIsPlaying] =
    useState(false);

  const [searchTerm, setSearchTerm] =
    useState("");

  const [recentSongs, setRecentSongs] =
    useState([]);

  useEffect(() => {
    const isLoggedIn =
      localStorage.getItem("loggedIn");

    if (isLoggedIn) {
      setLoggedIn(true);
    }
  }, []);

  const handlePlayPause = (song) => {
    if (
      currentSong?.id === song.id &&
      isPlaying
    ) {
      audioRef.current.pause();

      setIsPlaying(false);
    } else {
      setCurrentSong(song);

      setRecentSongs((prev) => {
        const filtered =
          prev.filter(
            (item) => item.id !== song.id
          );

        return [
          song,
          ...filtered,
        ].slice(0, 4);
      });

      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();

          setIsPlaying(true);
        }
      }, 100);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("loggedIn");

    setLoggedIn(false);

    navigate("/login");
  };

  const scrollToSongs = () => {
    songsSectionRef.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  const filteredSongs = songs.filter(
    (song) =>
      song.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      song.artist
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <nav className="navbar">
        <div className="logo-section">
          <div className="logo-icon">
            🎧
          </div>

          <div>
            <h2 className="logo">
              PulseBeat
            </h2>

            <p className="logo-tagline">
              Feel Every Beat
            </p>
          </div>
        </div>

        <div className="nav-links">
          <Link to="/">Home</Link>

          <Link to="/favorites">
            Favorites
          </Link>

          {!loggedIn ? (
            <Link to="/login">
              Login
            </Link>
          ) : (
            <div className="profile-section">
              <button
                className="profile-btn"
                onClick={() =>
                  setShowMenu(!showMenu)
                }
              >
                👤 admin
              </button>

              {showMenu && (
                <div className="profile-menu">
                  <button
                    onClick={() =>
                      navigate("/admin")
                    }
                  >
                    Dashboard
                  </button>

                  <button
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <div className="hero-section">
        <div className="hero-overlay">
          <p className="featured-text">
            FEATURED ARTIST
          </p>

          <h1>
            Feel The Rhythm 🎶
          </h1>

          <p className="hero-description">
            Dive into immersive soundscapes,
            trending albums and cinematic
            music experiences with
            PulseBeat.
          </p>

          <button
            className="hero-btn"
            onClick={scrollToSongs}
          >
            Explore Now
          </button>

          <input
            type="text"
            placeholder="Search songs..."
            className="search-bar"
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(
                e.target.value
              )
            }
          />
        </div>
      </div>

      <div className="recent-section">
        <h2>
          Recently Played 🎵
        </h2>

        <div className="recent-grid">
          {(recentSongs.length > 0
            ? recentSongs
            : songs.slice(0, 4)
          ).map((song) => (
            <div
              className="recent-card"
              key={song.id}
            >
              <img
                src={song.image}
                alt={song.title}
              />

              <p>{song.title}</p>
            </div>
          ))}
        </div>
      </div>

      <div
        className="song-grid"
        ref={songsSectionRef}
      >
        {filteredSongs.map((song) => (
          <div
            className={
              currentSong?.id === song.id &&
              isPlaying
                ? "song-card active-song"
                : "song-card"
            }
            key={song.id}
          >
            <img
              src={song.image}
              alt={song.title}
            />

            <h2>{song.title}</h2>

            <p>{song.artist}</p>

            <button
              className="play-btn"
              onClick={() =>
                handlePlayPause(song)
              }
            >
              {currentSong?.id === song.id &&
              isPlaying
                ? "⏸ Pause"
                : "▶ Play"}
            </button>

            <button
              className="fav-btn"
              onClick={() =>
                toggleFavorite(song.id)
              }
            >
              {song.favorite
                ? "❤️ Favorited"
                : "🤍 Favorite"}
            </button>
          </div>
        ))}
      </div>

      {currentSong && (
        <div className="music-player">
          <div className="player-info">
            <img
              src={currentSong.image}
              alt={currentSong.title}
              className={
                isPlaying
                  ? "player-image rotating"
                  : "player-image"
              }
            />

<div>
  <div className="song-title-row">
    <h3>
      {currentSong.title}
    </h3>

    {isPlaying && (
      <div className="equalizer">
        <span></span>
        <span></span>
        <span></span>
        <span></span>
      </div>
    )}
  </div>

  <p>
    {currentSong.artist}
  </p>
</div>
          </div>

          <audio
            controls
            ref={audioRef}
            src={currentSong.audio}
          />
        </div>
      )}
    </div>
  );
};

export default Home;