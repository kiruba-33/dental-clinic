import { useState } from "react";
import HeroConceptA from "../components/concepts/HeroConceptA";
import HeroConceptB from "../components/concepts/HeroConceptB";
import HeroConceptC from "../components/concepts/HeroConceptC";

const CONCEPTS = [
  { id: "a", label: "Concept A — Swiss Editorial" },
  { id: "b", label: "Concept B — Architectural Healthcare" },
  { id: "c", label: "Concept C — Digital Dental Experience" },
];

export default function HeroConceptsPage({ onBookClick, onNavigateHome }) {
  const [activeTab, setActiveTab] = useState("a");

  return (
    <div className="flex min-h-[100svh] flex-col bg-pure font-sans text-ink">
      {/* Temporary preview switcher bar */}
      <div className="sticky top-0 z-50 border-b border-line bg-pure">
        <div className="mx-auto flex max-w-editorial flex-wrap items-center justify-between gap-3 px-5 py-2.5 sm:px-8 lg:px-12">
          <div
            role="tablist"
            aria-label="Hero concept comparison"
            className="flex flex-wrap items-center gap-4 sm:gap-7"
          >
            {CONCEPTS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`border-b-2 py-1.5 text-[13px] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy sm:text-[13.5px] ${
                    isSelected
                      ? "border-sky font-bold text-navy"
                      : "border-transparent font-medium text-muted hover:text-navy"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="text-[13px] font-semibold text-navy underline decoration-sky decoration-2 underline-offset-4 transition-colors hover:text-navy-dark"
          >
            Back to Homepage
          </a>
        </div>
      </div>

      {/* Active hero concept preview */}
      <main id="concept-preview-stage" className="flex flex-1 flex-col">
        {activeTab === "a" && <HeroConceptA onBookClick={onBookClick} />}
        {activeTab === "b" && <HeroConceptB onBookClick={onBookClick} />}
        {activeTab === "c" && <HeroConceptC onBookClick={onBookClick} />}
      </main>
    </div>
  );
}
