import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Favorites from "./pages/Favorites";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import SoundCapsule from "./pages/SoundCapsule";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route path="/login" element={<Login />} />

        <Route path="/admin" element={<Admin />} />

        <Route
          path="/soundcapsule"
          element={<SoundCapsule />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;