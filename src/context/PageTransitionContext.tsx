import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";

interface PageTransitionContextType {
  isAnimating: boolean;
  navigateTo: (path: string) => void;
}

const PageTransitionContext = createContext<PageTransitionContextType>({
  isAnimating: false,
  navigateTo: () => {},
});

export const usePageTransition = () => useContext(PageTransitionContext);

export function PageTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAnimating, setIsAnimating] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const pendingPath = useRef("");

  const navigateTo = useCallback(
    (path: string) => {
      // Do not animate if already there or mid animation
      if (isAnimating || location.pathname === path) return;

      pendingPath.current = path;
      setIsAnimating(true);

      // Navigate at midpoint overlay is fully opaque user sees nothing
      window.setTimeout(() => {
        navigate(pendingPath.current);
        window.scrollTo({ top: 0 });
      }, 800);

      // End transition a tick after CSS animation finishes 1800ms
      window.setTimeout(() => setIsAnimating(false), 1950);
    },
    [isAnimating, navigate, location.pathname]
  );

  return (
    <PageTransitionContext.Provider value={{ isAnimating, navigateTo }}>
      {children}
    </PageTransitionContext.Provider>
  );
}
