import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "./config";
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
  const [copiedSource, setCopiedSource] = useState<"cta" | "footer" | null>(
    null,
  );
  const [legalDoc, setLegalDoc] = useState<LegalDocType | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((targetId: string) => {
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleCopyEmail = useCallback(async (source: "cta" | "footer") => {
    const email = siteConfig.contactEmail;
    let success = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(email);
        success = true;
      } catch {
        success = false;
      }
    }

    if (!success) {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      }
      document.body.removeChild(textarea);
    }

    if (success) {
      setCopiedSource(source);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedSource(null);
      }, 2200);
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
        <FinalCtaSection
          copied={copiedSource === "cta"}
          onCopyEmail={() => handleCopyEmail("cta")}
        />
      </main>
      <Footer
        copied={copiedSource === "footer"}
        onCopyEmail={() => handleCopyEmail("footer")}
        onOpenLegal={setLegalDoc}
      />
      <LegalModal docType={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}

export default App;
