import type { JSX } from "react";
export type Feature = {
  id: number;
  icon: JSX.Element;
  title: string;
  paragraph: string;
  /** SOS-015 R4.3: a card with a page links to it; the others stay plain cards. */
  href?: string;
};
