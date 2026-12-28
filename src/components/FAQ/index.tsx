"use client";

import FaqSection from "./FaqSection";

/** The home page's FAQ: q8 answers the local searches (who we are, which cities). */
const FAQ = () => (
  <FaqSection
    namespace="FAQ"
    questionKeys={["q1", "q2", "q3", "q4", "q5", "q6", "q7", "q8", "q9"]}
  />
);

export default FAQ;
