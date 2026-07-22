import { SECTION_IDS, type SectionId } from "../data/sections";

function getScrollBehavior(): ScrollBehavior {
  if (typeof window === "undefined") return "auto";
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ? "instant"
    : "smooth";
}

export function scrollToSection(id: SectionId): boolean {
  const element = document.getElementById(id);
  if (!element) return false;

  element.scrollIntoView({ behavior: getScrollBehavior(), block: "start" });
  return true;
}

export function scrollToTop(): void {
  window.scrollTo({ top: 0, behavior: getScrollBehavior() });
}

export function navigateToSection(id: SectionId): boolean {
  if (id === SECTION_IDS.hero) {
    scrollToTop();
    return true;
  }

  return scrollToSection(id);
}
