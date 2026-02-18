import { Routes, Route, Link } from "react-router-dom";
import Aboutpage from "./AboutPage";
import "./App.css";

function App() {
  return (
    <div className="Container min-h-screen flex items-center justify-center">

      <Routes>
        <Route
          path="/"element={
            <Link to="/about" className="text-4xl px-5 py-2 font-bold text-white bg-rose-600 rounded">
             TO DO LIST
            </Link>
          }
        />

        <Route path="/about"action element={<Aboutpage />} />

      </Routes>

    </div>
  );
}

export default App;
