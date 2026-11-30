"use client";

import { useEffect } from "react";

export default function ScrollUp() {
  // Braces matter: Chrome's scrollTo() now returns a Promise, and an effect that returns anything
  // but a function makes React call it as a cleanup on unmount — "destroy is not a function".
  useEffect(() => {
    window.document.scrollingElement?.scrollTo(0, 0);
  }, []);

  return null;
}
