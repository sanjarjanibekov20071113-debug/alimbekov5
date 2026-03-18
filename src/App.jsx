import React, { useState } from "react";
import "./App.css";

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentFolder, setCurrentFolder] = useState(null);
  const [username, setUsername] = useState("Marmelab");

  const folders = [
    { id: 1, name: "Nature", icon: "🌲", images: [
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05",
      "https://images.unsplash.com/photo-1501854140801-50d01698950b"
    ]},
    { id: 2, name: "Ocean", icon: "🌊", images: [
      "https://images.unsplash.com/photo-1439405326854-014607f694d7",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      "https://images.unsplash.com/photo-1519046904884-53103b34b206"
    ]},
    { id: 3, name: "Travel", icon: "✈️", images: [
      "https://images.unsplash.com/photo-1488085061387-422e29b40080",
      "https://images.unsplash.com/photo-1503220317375-aaad61436b1b",
      "https://images.unsplash.com/photo-1527631746610-bca00a040d60"
    ]},
    { id: 4, name: "Cities", icon: "🏙️", images: [
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000",
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df",
      "https://images.unsplash.com/photo-1514565131-fce0801e5785"
    ]},
  ];

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  // Экран логина (как на видео)
  if (!isLoggedIn) {
    return (
      <div className="login-screen">
        <div className="login-card">
          <div className="lock-header">
            <div className="lock-circle">🔒</div>
          </div>
          <form onSubmit={handleLogin} className="login-form">
            <div className="input-field">
              <label>Username</label>
              <input type="text" value={username} readOnly />
            </div>
            <div className="input-field">
              <label>Password</label>
              <input type="password" value="********" readOnly />
            </div>
            <button className="signin-btn">SIGN IN</button>
          </form>
        </div>
      </div>
    );
  }

  // Экран внутри папки
  if (currentFolder) {
    return (
      <div className="dark-theme gallery-view fade-in">
        <header className="folder-header">
          <button onClick={() => setCurrentFolder(null)} className="back-btn">← Назад к папкам</button>
          <h2>{currentFolder.name}</h2>
        </header>
        <div className="images-grid">
          {currentFolder.images.map((img, i) => (
            <div key={i} className="image-card">
              <img src={`${img}?auto=format&fit=crop&w=400&h=300`} alt="gallery" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Главный экран с папками (Темный стиль)
  return (
    <div className="dark-theme main-gallery fade-in">
      <header className="top-bar">
        <h1>Cloud Drive</h1>
        <button onClick={() => setIsLoggedIn(false)} className="logout-btn">Выйти</button>
      </header>

      <div className="folders-container">
        {folders.map(folder => (
          <div key={folder.id} className="folder-item" onClick={() => setCurrentFolder(folder)}>
            <div className="folder-preview">
              <span className="folder-emoji">{folder.icon}</span>
              <div className="mini-thumbs">
                {folder.images.slice(0, 3).map((img, i) => (
                  <img key={i} src={`${img}?auto=format&fit=crop&w=30&h=30`} alt="thumb" />
                ))}
              </div>
            </div>
            <div className="folder-info">
              <h3>{folder.name}</h3>
              <p>{folder.images.length} файлов</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}