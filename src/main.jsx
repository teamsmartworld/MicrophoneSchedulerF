import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "bootstrap/dist/css/bootstrap.css";
import "./index.css";
import Home from "./pages/Home.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./hooks/useTheme.jsx";
import { CookiesProvider } from "react-cookie";
import { GlobalProvider } from "./components/context.jsx";
import NavBar from "./components/layout/NavBar.jsx";
import LogIn from "./pages/LogIn.jsx";
import UserService from "./components/UserService.jsx";
import Register from "./components/Register.jsx";
import Dashboard from "./components/layout/Dashboard.jsx";
import ActorScenes from "./components/ActorScenes.jsx";
import Footer from "./components/Footer.jsx";
import About from "./components/About.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <GlobalProvider>
      <ThemeProvider>
        <CookiesProvider>
          <NavBar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/home" element={<Home />} />
            <Route path="/userservice" element={<UserService />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<LogIn />} />
            <Route path="/dashboard/*" element={<Dashboard />} />
            <Route path="/actorscenes" element={<ActorScenes />} />
            <Route path="about" element={<About />} />
          </Routes>
          {/*<Footer />*/}
        </CookiesProvider>
      </ThemeProvider>
    </GlobalProvider>
  </BrowserRouter>
);
