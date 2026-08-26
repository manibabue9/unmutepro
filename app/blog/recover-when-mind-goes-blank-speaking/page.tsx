import type { Metadata } from "next";
import BlogArticle from "@/components/BlogArticle";

export const metadata: Metadata = {
  title: "What to Do When Your Mind Goes Blank While Speaking",
  description: "Use practical pause, reset and response-structure techniques to recover during interviews, presentations and group discussions.",
  alternates: { canonical: "/blog/recover-when-mind-goes-blank-speaking" },
};

export default function Page() {
  return <BlogArticle
    title="What to Do When Your Mind Goes Blank While Speaking"
    description="Losing your next thought does not have to end the answer. A short pause and a simple structure can help you recover without apologising repeatedly."
    category="Speaking Confidence"
    published="August 27, 2026"
    readingTime="7 min read"
    takeaway="Pause, acknowledge the question, choose one simple structure and continue. Recovery is a communication skill, not evidence that you cannot speak."
    sections={[
      { heading: "Why the mind goes blank", paragraphs: ["Pressure can make you monitor grammar, vocabulary, eye contact and the listener's reaction at the same time. That overload makes it harder to retrieve your next idea.", "The solution is not to speak faster. Reduce the number of decisions you are trying to make."] },
      { heading: "Use the PAUSE reset", numbered: ["Pause: Stop for two or three seconds and breathe out slowly.", "Acknowledge: Use a natural bridge such as That is a useful question.", "Understand: Identify whether the listener wants a reason, example, decision or experience.", "Structure: Choose a familiar frame.", "Express: Continue with one clear point at a time."] },
      { heading: "Helpful recovery phrases", bullets: ["Let me organise my thoughts for a moment.", "The main point I would highlight is...", "I would answer that in two parts.", "A relevant example is...", "Let me clarify what I mean."] },
      { heading: "Choose one small structure", bullets: ["Opinion: Point - Reason - Example", "Experience: Situation - Action - Result", "Explanation: What - How - Why", "Recommendation: Choice - Evidence - Next step", "Presentation: Signpost - Key point - Transition"] },
      { heading: "If you forget a word", paragraphs: ["Describe the meaning using simpler language instead of stopping. If you forget the word deadline, you might say the date by which the work must be finished.", "Communication success means transferring the idea clearly, not proving that you know every word."] },
      { heading: "If you lose your place in a presentation", numbered: ["Return to the slide title or central message.", "Summarise the last completed point.", "Use a transition such as The next important issue is...", "Continue from the next visible cue rather than trying to remember the exact script."] },
      { heading: "What not to do", bullets: ["Do not apologise several times", "Do not restart the entire answer", "Do not fill every pause with sounds", "Do not guess facts you cannot remember", "Do not conclude that one difficult moment defines your ability"] },
      { heading: "Five-minute recovery practice", numbered: ["Choose three common interview questions.", "Allow yourself one planned three-second pause in each answer.", "Use a recovery phrase and one response structure.", "Review whether the answer was understandable and complete.", "Repeat until pausing feels deliberate rather than frightening."] },
    ]}
  />;
}

