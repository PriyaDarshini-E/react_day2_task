import { Routes, Route, Link } from "react-router-dom";

import Home from "./Components/Home.jsx";
import About from "./Components/About.jsx";
import Cast from "./Components/Cast.jsx";
import Tickets from "./Components/Tickets.jsx";

import "./App.css";

function App() {
  return (
    <>
      <div className="navbar">
        <h2 className="logo">Kantara – Chapter 1</h2>

        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/cast">Cast</Link></li>
          <li><Link to="/tickets">Tickets</Link></li>
        </ul>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/cast" element={<Cast />} />
        <Route path="/tickets" element={<Tickets />} />
      </Routes>
    </>
  );
}

export default App;
