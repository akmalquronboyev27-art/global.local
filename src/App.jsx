import { useState } from "react";
import GlobalNews from "./components/GlobalNews";
import LocalNews from "./components/LocalNews";
import "./App.css";

function App() {
  const [activeTab, setActiveTab] = useState("global");

  return (
    <div className="app">
      {}
      <header className="header">
        <h1 className="logo">📰 NewsApp</h1>
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === "global" ? "active" : ""}`}
            onClick={() => setActiveTab("global")}
          >
            🌍 GlobalNews
          </button>
          <button
            className={`tab-btn ${activeTab === "local" ? "active" : ""}`}
            onClick={() => setActiveTab("local")}
          >
            📱 LocalNews
          </button>
        </div>
      </header>

      {}
      <main className="main-content">
        {activeTab === "global" ? <GlobalNews /> : <LocalNews />}
      </main>
    </div>
  );
}

export default App;
