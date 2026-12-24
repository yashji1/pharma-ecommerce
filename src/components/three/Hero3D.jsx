import { Component, Suspense, lazy, useEffect, useRef, useState } from "react";

// three.js is heavy, so the scene is loaded as a separate chunk after the page renders.
const HeroScene = lazy(() => import("./HeroScene"));

class SceneErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

// Pause rendering while the hero is scrolled out of view.
function useInView(ref) {
  const [inView, setInView] = useState(true);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref]);
  return inView;
}

const Glow = () => (
  <div className="absolute inset-[12%] rounded-full bg-[radial-gradient(circle,rgba(45,212,191,0.28)_0%,rgba(45,212,191,0.08)_55%,transparent_72%)]" />
);

export default function Hero3D() {
  const ref = useRef(null);
  const inView = useInView(ref);
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  // Matches Tailwind's lg breakpoint, where the hero shows this column.
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[32rem]">
      <Glow />
      {isDesktop && (
        <SceneErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <div className="absolute inset-0 animate-fade-in-up">
              <HeroScene animate={inView && !reducedMotion} />
            </div>
          </Suspense>
        </SceneErrorBoundary>
      )}
    </div>
  );
}
