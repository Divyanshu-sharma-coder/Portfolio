import { useState, useCallback, lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { SplashScreen } from "./components/SplashScreen";
import { Navbar } from "./components/Navbar";
import { MagneticCursor } from "./components/ui/magnetic-cursor";
import CinematicThemeSwitcher from "./components/ui/cinematic-theme-switcher";
import { PencilLoader } from "./components/ui/loader-1";
import { PageTransitionProvider } from "./context/PageTransitionContext";
import { RobotTransition } from "./components/RobotTransition";

const Home = lazy(() => import("./pages/Home").then((m) => ({ default: m.Home })));
const About = lazy(() => import("./pages/About").then((m) => ({ default: m.About })));
const Skills = lazy(() => import("./pages/Skills").then((m) => ({ default: m.Skills })));
const Projects = lazy(() => import("./pages/Projects").then((m) => ({ default: m.Projects })));
const Resume = lazy(() => import("./pages/Resume").then((m) => ({ default: m.Resume })));
const Music = lazy(() => import("./pages/Music"));
const Contact = lazy(() => import("./pages/Contact").then((m) => ({ default: m.Contact })));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-netflix-black">
      <PencilLoader />
    </div>
  );
}

export function App() {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <PageTransitionProvider>
      <MagneticCursorWrapper>
        <div className="min-h-screen bg-netflix-black text-netflix-light font-netflix animate-fade-in transition-colors duration-500"
          style={{ cursor: 'auto' }}
        >
          <Navbar />
          <RobotTransition />
          {/* Fixed theme toggle upper right corner */}
          <div className="fixed top-4 right-4 z-[9999]" style={{ transform: "scale(0.55)", transformOrigin: "top right" }}>
            <CinematicThemeSwitcher />
          </div>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/skills" element={<Skills />} />
              <Route path="/projects" element={<Projects />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/music" element={<Music />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </div>
      </MagneticCursorWrapper>
    </PageTransitionProvider>
  );
}

function MagneticCursorWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isMusic = location.pathname === "/music";

  if (isMusic) {
    return <>{children}</>;
  }

  return (
    <MagneticCursor
      magneticFactor={0.45}
      blendMode="exclusion"
      cursorSize={32}
      cursorColor="white"
      contrastBoost={1.6}
    >
      <div style={{ cursor: 'none' }}>{children}</div>
    </MagneticCursor>
  );
}
