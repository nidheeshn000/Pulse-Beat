import { useNavigate } from "react-router-dom";

import BackButton from "../components/BackButton";

import "../styles/Home.css";

const Admin = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <BackButton />

      <div className="admin-header">
        <h1 className="title">
          Admin Dashboard 🎧
        </h1>

        <p className="admin-subtitle">
          Manage songs, users and subscriptions
        </p>
      </div>

      <div className="admin-grid">
        <div className="admin-card">
          <h2>Total Users</h2>

          <p className="admin-number">
            1,248
          </p>
        </div>

        <div className="admin-card">
          <h2>Premium Users</h2>

          <p className="admin-number">
            842
          </p>
        </div>

        <div className="admin-card">
          <h2>Total Songs</h2>

          <p className="admin-number">
            12,540
          </p>
        </div>

        <div className="admin-card">
          <h2>Active Streams</h2>

          <p className="admin-number">
            4,321
          </p>
        </div>
      </div>

      <div className="admin-table">
        <h2>Recent Uploads</h2>

        <table>
          <thead>
            <tr>
              <th>Song</th>
              <th>Artist</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>Hukum</td>
              <td>Anirudh</td>
              <td>Published</td>
            </tr>

            <tr>
              <td>Fear Song</td>
              <td>Anirudh</td>
              <td>Published</td>
            </tr>

            <tr>
              <td>Ordinary Person</td>
              <td>Anirudh</td>
              <td>Trending</td>
            </tr>
          </tbody>
        </table>
      </div>

      <button
        className="capsule-btn"
        onClick={() =>
          navigate("/soundcapsule")
        }
      >
        Open Sound Capsule 🎶
      </button>
    </div>
  );
};

export default Admin;