import BackButton from "../components/BackButton";

import "../styles/Home.css";

const SoundCapsule = () => {
  return (
    <div className="container">
      <BackButton />

      <div className="capsule-header">
        <h1 className="title">
          PulseBeat Sound Capsule 🎶
        </h1>

        <p className="capsule-subtitle">
          Your yearly listening journey
        </p>
      </div>

      <div className="capsule-grid">
        <div className="capsule-card">
          <h2>Top Artist</h2>

          <p className="capsule-highlight">
            Anirudh Ravichander
          </p>
        </div>

        <div className="capsule-card">
          <h2>Total Listening Time</h2>

          <p className="capsule-highlight">
            48,320 Minutes
          </p>
        </div>

        <div className="capsule-card">
          <h2>Top Song</h2>

          <p className="capsule-highlight">
            Hukum
          </p>
        </div>

        <div className="capsule-card">
          <h2>Favorite Genre</h2>

          <p className="capsule-highlight">
            Mass & EDM
          </p>
        </div>
      </div>

      <div className="capsule-summary">
        <h2>Your Music Mood 🎧</h2>

        <p>
          This year you explored energetic
          beats, cinematic OSTs and mass
          tracks. Your listening pattern shows
          high engagement with Tamil albums
          and intense background scores.
        </p>
      </div>
    </div>
  );
};

export default SoundCapsule;