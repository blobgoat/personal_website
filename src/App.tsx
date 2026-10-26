import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import Home from "./Home";
import { TabListWrapper } from "./components/tab";
import React, { useEffect, useState } from "react";
import { Code } from "./Code";
import { Research } from "./Research";
import { Design } from "./Design";
import { GameDevelopment } from "./GameDevelopment";
import { Typewriter, typewriterDuration, type TypeSegment } from "./components/animations";
import { createStarBits, type StarBitsApi, type StarBitsOptions } from "collect-twirling-bits"

const starBitsConfig: StarBitsOptions = {
  spawnEveryMs: 5000, // Spawn a new star every 5 seconds
  maxOnScreen: 10, // Maximum of 10 stars on screen at once
  starSize: 28, // Size of each star in pixels
  storageKey: "twirling-bits-total", // Key for localStorage to track total stars
  speedOfSpin: 5000, // Speed of spin in milliseconds
  spawnOverImages: false,
};

// Initializes the twirling bits with the specified configuration
const twirlingBits: StarBitsApi = createStarBits(starBitsConfig);

//this will start twirling bits animation, it should run concurrently
twirlingBits.start();

// Header name, typed out on first load
const headerSegments: TypeSegment[] = [
  { text: "var", className: "text-[#569CD6] mr-2" },
  { text: "Jacob Seaman", className: "text-[#7FB3CB] mr-2" },
  { text: ":", className: "text-white" },
];
// Social icons fade in one by one once the name has finished typing
const iconsStartMs = typewriterDuration(headerSegments) + 150;
const iconDelay = (i: number) => ({ "--delay": `${iconsStartMs + i * 90}ms` } as React.CSSProperties);

// Social icon hover: pop up and brighten on hover/focus, squish when pressed
const socialIconAnim =
  "transition duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] " +
  "group-hover:scale-125 group-hover:-translate-y-0.5 group-hover:brightness-125 group-hover:drop-shadow-[0_3px_4px_rgba(0,0,0,0.6)] " +
  "group-focus-visible:scale-125 group-focus-visible:-translate-y-0.5 " +
  "group-active:scale-95 group-active:translate-y-0 group-active:duration-75 " +
  "motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-hover:translate-y-0";

function App() {
  const [currentPage, setCurrentPage] = useState("Home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    switch (location.pathname) {
      case "/code":
        setCurrentPage("Code");
        break;
      case "/research":
        setCurrentPage("Research");
        break;
      case "/design":
        setCurrentPage("Design");
        break;
      case "/game_design":
        setCurrentPage("Game Design");
        break;
      case "/":
        setCurrentPage("Home");
        break;
      default:
        setCurrentPage("Home");
        navigate("/");
    }
  }, [location.pathname, navigate]);

  // Page setters
  const setPageToCoding = () => {
    setCurrentPage("Code");
    navigate("/code");
    window.scrollTo(0, 0);
  };

  const setPageToResearch = () => {
    setCurrentPage("Research");
    navigate("/research");
    window.scrollTo(0, 0);
  };

  const setPageToDesign = () => {
    setCurrentPage("Design");
    navigate("/design");
    window.scrollTo(0, 0);
  };

  const setPageToGameDesign = () => {
    setCurrentPage("Game Design");
    navigate("/game_design");
    window.scrollTo(0, 0);
  };

  const setPageToHome = () => {
    setCurrentPage("Home");
    navigate("/");
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-[#C1C1C1]">
      {/* Top bar */}
      <header className="sticky top-0 z-10 bg-[#202124]">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-left justify-between gap-3">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => (setPageToHome(), window.scrollTo(0, 0))}
            >
              <h1 className="font-['IBM Plex Mono'] text-[18px] md:text-[30px]">
                <Typewriter segments={headerSegments} caretClassName="text-white" />
              </h1>
            </div>

            <nav className="flex items-center gap-2 md:gap-3">
              <a
                href="mailto:jacobaaronseaman@gmail.com"
                aria-label="Email"
                className="group flex items-center anim-fade-up rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EC9B0]"
                style={iconDelay(0)}
                rel="noopener noreferrer"
              >
                <img
                  src="assets/images/icons/email_big.png"
                  alt="Email"
                  className={`w-full h-full max-w-[24px] max-h-[24px] ${socialIconAnim}`}
                />
              </a>
              <a
                href="https://www.instagram.com/jacobaaronseaman/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="group flex items-center anim-fade-up rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EC9B0]"
                style={iconDelay(1)}
              >
                <img
                  src="assets/images/icons/instagram_big.png"
                  alt="Instagram"
                  className={`w-full h-full max-w-[24px] max-h-[24px] ${socialIconAnim}`}
                />
              </a>
              <a
                href="https://www.linkedin.com/in/jacob-seaman-096536220/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group flex items-center anim-fade-up rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EC9B0]"
                style={iconDelay(2)}
              >
                <img
                  src="assets/images/icons/linked_in_big.png"
                  alt="LinkedIn"
                  className={`w-full h-full max-w-[24px] max-h-[24px] ${socialIconAnim}`}
                />
              </a>
              <a
                href="https://github.com/blobgoat"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group flex items-center anim-fade-up rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4EC9B0]"
                style={iconDelay(3)}
              >
                <img
                  src="assets/images/icons/github_big.png"
                  alt="GitHub"
                  className={`w-full h-full max-w-[24px] max-h-[24px] ${socialIconAnim}`}
                />
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-[#65676D] noise-25 flex flex-col">
        <div className="h-2" />
        <div className="flex-1">
          <TabListWrapper
            currentPage={currentPage}
            onSelect={(page) => setCurrentPage(page)}
            setPageToResearch={setPageToResearch}
            setPageToCoding={setPageToCoding}
            setPageToDesign={setPageToDesign}
            setPageToHome={setPageToHome}
            setPageToGameDesign={setPageToGameDesign}
          />
        </div>
        <div className="h-2" />
      </div>

      {/* Routes */}
      <div className="min-h-screen flex justify-center">
        <div className="w-full max-w-4xl px-4">
          {/* keyed by route so each page fades in when you switch tabs */}
          <div key={location.pathname} className="anim-page">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  setCurrentPage={setCurrentPage}
                  setPageToResearch={setPageToResearch}
                  setPageToCoding={setPageToCoding}
                  setPageToDesign={setPageToDesign}
                  setPageToHome={setPageToHome}
                  setPageToGameDesign={setPageToGameDesign}
                />
              }
            />
            <Route
              path="/code"
              element={
                <Code />
              }
            />
            <Route
              path="/research"
              element={
                <Research />
              }
            />
            <Route
              path="/design"
              element={
                <Design />
              }
            />
            <Route
              path="/game_design"
              element={
                <GameDevelopment />

              }
            />
          </Routes>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center text-xs text-white bg-[#65676D] h-[72px] flex items-center justify-center mt-1">
        Website both designed and programmed by Jacob Seaman
      </footer>
    </div>
  );
}

export default App;
