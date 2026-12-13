import { useCallback, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ComparisonSection } from "./components/ComparisonSection";
import { ProcessSection } from "./components/ProcessSection";
import { DeliverablesSection } from "./components/DeliverablesSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { LegalModal, type LegalDocType } from "./components/LegalModal";

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);

  const scrollToSection = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] text-[#09090B]">
      <Navbar onNavigate={scrollToSection} />
      <main>
        <Hero onSeeProcess={() => scrollToSection("process")} />
        <ComparisonSection />
        <ProcessSection />
        <DeliverablesSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;
