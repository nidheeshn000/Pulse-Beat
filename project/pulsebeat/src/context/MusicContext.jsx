import { createContext, useState } from "react";

import songsData from "../data/songs";

export const MusicContext = createContext();

const MusicProvider = ({ children }) => {
  const [songs, setSongs] = useState(songsData);

  const toggleFavorite = (id) => {
    const updatedSongs = songs.map((song) =>
      song.id === id
        ? { ...song, favorite: !song.favorite }
        : song
    );

    setSongs(updatedSongs);
  };

  return (
    <MusicContext.Provider
      value={{ songs, toggleFavorite }}
    >
      {children}
    </MusicContext.Provider>
  );
};

export default MusicProvider;