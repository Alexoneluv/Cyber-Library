import { lazy, Suspense } from "react";
import HeroSection from "./components/HeroSection";

const ProjectsSection = lazy(() => import("./components/ProjectsSection"));
const ContactSection = lazy(() => import("./components/ContactSection"));

function ProjectsFallback() {
  return (
    <section
      aria-hidden
      className="border-t border-white/80 bg-black px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl animate-pulse space-y-8">
        <div className="mx-auto h-6 w-48 rounded bg-red-400/10" />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((key) => (
            <div
              key={key}
              className="h-48 rounded-lg border border-white/60 bg-black/60"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactFallback() {
  return (
    <section
      aria-hidden
      className="mx-auto w-full max-w-3xl px-4 pb-20 pt-4 sm:px-6"
    >
      <div className="h-40 animate-pulse rounded-lg border border-white/60 bg-black/60" />
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-black text-white" style={{ backgroundColor: "#000000", color: "#ffffff" }}>
      <a href="#terminal" className="skip-link">
        Skip to terminal
      </a>
      <HeroSection />
      <Suspense fallback={<ProjectsFallback />}>
        <ProjectsSection />
      </Suspense>
      <Suspense fallback={<ContactFallback />}>
        <ContactSection />
      </Suspense>
    </main>
  );
}
