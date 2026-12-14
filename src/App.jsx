
import { useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import OnboardingSlider from "./components/continuebox.jsx";
import LoginScreen from "./components/accoun.jsx";
import BottomNav from "./components/BottomNav.jsx";
import Intro from "./components/Intro";

import Home from "./pages/Home";
import Archive from "./pages/Archive";
import Popular from "./pages/Popular";
import Settings from "./pages/Settings";

import { NewsProvider } from "./context/NewsContext";
import { ThemeProvider } from "./context/ThemeContext";

import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  if (showIntro) {
    return <Intro onFinish={() => setShowIntro(false)} />;
  }

  if (showOnboarding) {
    return (
      <OnboardingSlider
        onFinish={() => setShowOnboarding(false)}
      />
    );
  }

  if (!isLoggedIn) {
    return <LoginScreen onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <ThemeProvider>
      <NewsProvider>
        <BrowserRouter>

          <div className="app-container">

            <main className="app-content">

              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/archive" element={<Archive />} />

                <Route path="/popular" element={<Popular />} />

                <Route path="/settings" element={<Settings />} />

                <Route
                  path="*"
                  element={<Navigate to="/" replace />}
                />
              </Routes>

            </main>

            <BottomNav />

          </div>

        </BrowserRouter>
      </NewsProvider>
    </ThemeProvider>
  );
}

export default App;
