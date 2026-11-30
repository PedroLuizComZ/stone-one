"use client";

import FaqSection from "./FaqSection";

/** The home page's FAQ: the same seven keys it has always rendered. */
const FAQ = () => (
  <FaqSection
    namespace="FAQ"
    questionKeys={["q1", "q2", "q3", "q4", "q5", "q6", "q7"]}
  />
);

export default FAQ;
