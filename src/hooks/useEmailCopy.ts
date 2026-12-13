import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Copies an email address to the clipboard on click without blocking
 * native link navigation (e.g. mailto:), exposing a temporary copied state.
 */
export function useEmailCopy(email: string, durationMs = 2500) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const triggerCopy = useCallback(() => {
    const markCopied = () => {
      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, durationMs);
    };

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(email)
        .then(markCopied)
        .catch(() => {
          // Ignore clipboard denial so mailto navigation proceeds uninterrupted
        });
      return;
    }

    const textarea = document.createElement("textarea");
    textarea.value = email;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    try {
      if (document.execCommand("copy")) {
        markCopied();
      }
    } catch {
      // Ignore fallback failures
    } finally {
      document.body.removeChild(textarea);
    }
  }, [email, durationMs]);

  return { copied, triggerCopy };
}
