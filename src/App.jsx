
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Menu } from "./pages/Menu.jsx";
import { Game } from "./pages/Game.jsx";

export const App = () => {
  return (
    <Router>
      <Routes>
          <Route path="/" element={<Menu />} />
          <Route path="/game/:roomId" element={<Game />} />
          <Route path="*" element={<Menu />} />
        </Routes>
      </Router>
  );
};
