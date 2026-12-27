import { useCallback, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ProcessSection } from "./components/ProcessSection";
import { FaqSection } from "./components/FaqSection";
import { FinalCtaSection } from "./components/FinalCtaSection";
import { Footer } from "./components/Footer";
import { LegalModal, type LegalDocType } from "./components/LegalModal";
import { SampleLeadsModal } from "./components/SampleLeadsModal";

export function App() {
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const [sampleLeadsOpen, setSampleLeadsOpen] = useState(false);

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
        <Hero onOpenSampleLeads={() => setSampleLeadsOpen(true)} />
        <ProcessSection />
        <FaqSection />
        <FinalCtaSection onOpenSampleLeads={() => setSampleLeadsOpen(true)} />
      </main>
      <Footer onOpenLegal={setLegalDoc} />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
      <SampleLeadsModal
        open={sampleLeadsOpen}
        onClose={() => setSampleLeadsOpen(false)}
      />
    </div>
  );
}

export default App;
