import { useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import Beranda from "./pages/Beranda";
import BookDetail from "./components/BookDetail";
import DetailBuku from "./pages/DetailBuku";

function App() {
  const [count, setCount] = useState(0);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/beranda" element={<Beranda />} />
        <Route path="/detail/:id" element={<DetailBuku />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
